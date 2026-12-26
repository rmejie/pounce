// For x64 processors without AVX. The pinned ggml has only plain code for the
// numbers in Pounce's speech model there. This gives exactly the same sums.
#include <string.h>
#include <tmmintrin.h>

#include "ggml-cpu-impl.h"
#include "ggml-impl.h"
#include "ggml-quants.h"
#include "simd-mappings.h"

// One byte for each of 16 bits: 16 where it's set, as the fifth bit of a number.
static __m128i fifth_bits(uint16_t bits) {
    const __m128i each = _mm_set1_epi64x((long long)0x8040201008040201ULL);
    const __m128i spread = _mm_shuffle_epi8(_mm_cvtsi32_si128(bits),
        _mm_setr_epi8(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1));
    return _mm_and_si128(_mm_cmpeq_epi8(_mm_and_si128(spread, each), each), _mm_set1_epi8(16));
}

void pounce_vec_dot_q5_1_q8_1(int n, float * s, size_t bs, const void * vx, size_t bx,
                              const void * vy, size_t by, int nrc) {
    (void) bs; (void) bx; (void) by; (void) nrc;
    const block_q5_1 * x = vx;
    const block_q8_1 * y = vy;
    const __m128i four = _mm_set1_epi8(15), ones = _mm_set1_epi16(1);
    float sum = 0;

    for (int i = 0; i < n / QK8_1; i++) {
        uint16_t high[2];
        memcpy(high, x[i].qh, sizeof(high));
        const __m128i q = _mm_loadu_si128((const __m128i *) x[i].qs);
        const __m128i a = _mm_or_si128(_mm_and_si128(q, four), fifth_bits(high[0]));
        const __m128i b = _mm_or_si128(_mm_and_si128(_mm_srli_epi16(q, 4), four), fifth_bits(high[1]));
        // At most 2 * 31 * 128, so 16 bits are enough for each pair.
        const __m128i pairs = _mm_add_epi16(
            _mm_maddubs_epi16(a, _mm_loadu_si128((const __m128i *) y[i].qs)),
            _mm_maddubs_epi16(b, _mm_loadu_si128((const __m128i *) y[i].qs + 1)));
        __m128i four_sums = _mm_madd_epi16(pairs, ones);
        four_sums = _mm_add_epi32(four_sums, _mm_shuffle_epi32(four_sums, 0x4E));
        four_sums = _mm_add_epi32(four_sums, _mm_shuffle_epi32(four_sums, 0xB1));
        sum += (GGML_CPU_FP16_TO_FP32(x[i].d) * GGML_CPU_FP16_TO_FP32(y[i].d)) * _mm_cvtsi128_si32(four_sums)
             + GGML_CPU_FP16_TO_FP32(x[i].m) * GGML_CPU_FP16_TO_FP32(y[i].s);
    }
    *s = sum;
}
