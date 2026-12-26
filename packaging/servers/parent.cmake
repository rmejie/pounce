# Add one file to the packaged server without patching its pinned source.
set(POUNCE_PARENT "${CMAKE_CURRENT_LIST_DIR}/parent.cpp")
cmake_language(DEFER DIRECTORY "${CMAKE_SOURCE_DIR}" CALL target_sources
  ${POUNCE_TARGET} PRIVATE "${POUNCE_PARENT}")
# The program for older PCs. Every processor with SSE4.2, which ggml asks for
# here, has SSE3 and SSSE3 too, but Microsoft's compiler never says so.
if(POUNCE_SSE)
  set(POUNCE_SSE_FILE "${CMAKE_CURRENT_LIST_DIR}/sse.c")
  function(pounce_sse)
    target_sources(ggml-cpu PRIVATE "${POUNCE_SSE_FILE}")
    target_compile_definitions(ggml-cpu PRIVATE __SSE3__ __SSSE3__)
    set_property(SOURCE "${CMAKE_SOURCE_DIR}/ggml/src/ggml-cpu/arch/x86/quants.c"
      TARGET_DIRECTORY ggml-cpu APPEND PROPERTY COMPILE_DEFINITIONS
      ggml_vec_dot_q5_1_q8_1_generic=pounce_vec_dot_q5_1_q8_1)
  endfunction()
  cmake_language(DEFER DIRECTORY "${CMAKE_SOURCE_DIR}" CALL pounce_sse)
endif()
