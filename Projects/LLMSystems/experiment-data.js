const experiments = [
  {
    "labels": "Kernel latency (ms)",
    "a": [
      "Map",
      "Zip",
      "Reduce",
      "Matmul"
    ],
    "b": [
      0.14,
      0.19,
      0.35,
      1.8
    ],
    "la": [
      0.04,
      0.05,
      0.12,
      0.65
    ],
    "lb": "Reference"
  },
  {
    "labels": "Validation accuracy (%)",
    "a": [
      "Epoch 1",
      "Epoch 2",
      "Epoch 3",
      "Epoch 4"
    ],
    "b": [
      61,
      69,
      74,
      77
    ],
    "la": null,
    "lb": "Illustrative curve"
  },
  {
    "labels": "Example loss",
    "a": [
      "Epoch 1",
      "Epoch 2",
      "Epoch 3",
      "Epoch 4"
    ],
    "b": [
      5.4,
      4.3,
      3.6,
      3.1
    ],
    "la": [
      5.6,
      4.6,
      4.0,
      3.7
    ],
    "lb": "Train"
  },
  {
    "labels": "Illustrative latency (ms)",
    "a": [
      "Softmax FWD",
      "Softmax BWD",
      "LayerNorm FWD",
      "LayerNorm BWD"
    ],
    "b": [
      0.48,
      0.57,
      0.61,
      0.74
    ],
    "la": [
      0.16,
      0.22,
      0.19,
      0.2
    ],
    "lb": "Unfused"
  },
  {
    "labels": "Illustrative step time (ms)",
    "a": [
      "Single GPU",
      "Data parallel",
      "Pipeline parallel"
    ],
    "b": [
      180,
      110,
      125
    ],
    "la": null,
    "lb": "Example"
  },
  {
    "labels": "Illustrative mean learned reward",
    "a": [
      "Initial",
      "Update 10",
      "Update 20",
      "Update 30"
    ],
    "b": [
      -0.3,
      0.05,
      0.34,
      0.58
    ],
    "la": null,
    "lb": "Policy"
  },
  {
    "labels": "Illustrative throughput (tokens/s)",
    "a": [
      "Batch 1",
      "Batch 2",
      "Batch 4",
      "Batch 8"
    ],
    "b": [
      32,
      58,
      101,
      164
    ],
    "la": null,
    "lb": "Decode"
  }
];
