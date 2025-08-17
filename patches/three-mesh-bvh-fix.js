// This file is a patch to fix the BatchedMesh import error in three-mesh-bvh
// It provides a mock implementation of BatchedMesh to prevent the build error

// Export a mock BatchedMesh class
class MockBatchedMesh {
  constructor() {
    console.warn('MockBatchedMesh: This is a mock implementation to fix build errors');
  }
}

// Export the mock to be used by the patched module
module.exports = {
  BatchedMesh: MockBatchedMesh
}; 