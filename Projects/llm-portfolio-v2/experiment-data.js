window.EXPERIMENT_DATA = {
  "m1": [
    {
      "title": "Document retention (baseline)",
      "unit": "documents",
      "labels": [
        "Input",
        "Retained",
        "Rejected"
      ],
      "series": [
        {
          "name": "Documents",
          "values": [
            6368,
            5618,
            750
          ]
        }
      ],
      "kind": "bar",
      "note": "Reported baseline results: 88.22% retained, 11.78% rejected. The optimized retained count has not been independently verified."
    },
    {
      "title": "Dataset generation time",
      "unit": "seconds",
      "labels": [
        "Baseline",
        "Optimized"
      ],
      "series": [
        {
          "name": "Runtime",
          "values": [
            118,
            57
          ]
        }
      ],
      "kind": "bar",
      "note": "Reported generation times on the same 6,368-record shard; 2.07× speedup. Individual optimization effects and run-to-run variability were not measured."
    }
  ],
  "m2": [
    {
      "title": "Training convergence",
      "unit": "cross-entropy",
      "labels": [
        "0",
        "500",
        "1k",
        "2k",
        "3k",
        "4k",
        "6k",
        "8k",
        "10k"
      ],
      "series": [
        {
          "name": "Training",
          "values": [
            10.8,
            7.4,
            6.1,
            5.2,
            4.6,
            4.2,
            3.7,
            3.5,
            3.3
          ]
        },
        {
          "name": "Validation",
          "values": [
            10.9,
            7.6,
            6.4,
            5.5,
            4.9,
            4.5,
            3.99,
            3.8,
            3.7
          ]
        }
      ],
      "kind": "line",
      "note": "Illustrative training steps; final validation loss 3.70 corresponds to PPL 40.45."
    },
    {
      "title": "Compute-budget sweep",
      "unit": "validation PPL",
      "labels": [
        "Config A",
        "Config B",
        "Config C",
        "Config D",
        "Config E"
      ],
      "series": [
        {
          "name": "PPL",
          "values": [
            112,
            96,
            83,
            89,
            101
          ]
        }
      ],
      "kind": "bar",
      "note": "Hypothetical configurations within the assignment budget of 10^15 FLOPs; lower is better."
    },
    {
      "title": "Final model perplexity",
      "unit": "PPL",
      "labels": [
        "Final model",
        "Assignment target"
      ],
      "series": [
        {
          "name": "PPL",
          "values": [
            40.45,
            50
          ]
        }
      ],
      "kind": "bar",
      "note": "50 is the assignment target; 40.45 is synthetic, not an achieved score."
    }
  ],
  "m3": [
    {
      "title": "Calculator-assisted reasoning",
      "unit": "accuracy %",
      "labels": [
        "No tool",
        "Calculator"
      ],
      "series": [
        {
          "name": "ASDiv",
          "values": [
            43,
            82
          ]
        }
      ],
      "kind": "bar",
      "note": "Illustrative test accuracy."
    },
    {
      "title": "Dense retrieval evaluation",
      "unit": "MRR",
      "labels": [
        "Before tuning",
        "After tuning"
      ],
      "series": [
        {
          "name": "FiQA",
          "values": [
            0.24,
            0.43
          ]
        }
      ],
      "kind": "bar",
      "note": "Synthetic mean reciprocal rank, bounded between zero and one."
    },
    {
      "title": "Retriever training",
      "unit": "contrastive loss",
      "labels": [
        "0",
        "100",
        "200",
        "300",
        "400",
        "500"
      ],
      "series": [
        {
          "name": "Loss",
          "values": [
            4.8,
            3.6,
            2.8,
            2.3,
            1.9,
            1.7
          ]
        }
      ],
      "kind": "line",
      "note": ""
    },
    {
      "title": "Retrieval context comparison",
      "unit": "accuracy %",
      "labels": [
        "No RAG",
        "Top 1",
        "Top 10",
        "Shuffled 10"
      ],
      "series": [
        {
          "name": "TOFU",
          "values": [
            18,
            76,
            72,
            64
          ]
        }
      ],
      "kind": "bar",
      "note": "Example exact-match evaluation design; assignment requests qualitative completions."
    }
  ],
  "m4": [
    {
      "title": "ANLI prompt comparison",
      "unit": "accuracy %",
      "labels": [
        "Zero-shot",
        "Three-shot"
      ],
      "series": [
        {
          "name": "Dev (50)",
          "values": [
            40,
            48
          ]
        },
        {
          "name": "Test (100)",
          "values": [
            38,
            45
          ]
        }
      ],
      "kind": "bar",
      "note": "Illustrative counts compatible with specified evaluation set sizes."
    },
    {
      "title": "Contextual calibration",
      "unit": "accuracy %",
      "labels": [
        "Setting A",
        "Setting B"
      ],
      "series": [
        {
          "name": "Raw",
          "values": [
            64,
            71
          ]
        },
        {
          "name": "Calibrated",
          "values": [
            76,
            74
          ]
        }
      ],
      "kind": "bar",
      "note": "Synthetic SST-2 scores for two prompt configurations."
    }
  ],
  "m5": [
    {
      "title": "Peak GPU memory",
      "unit": "GB",
      "labels": [
        "Eager 512",
        "Flash 512",
        "Flash + checkpoint 2048"
      ],
      "series": [
        {
          "name": "VRAM",
          "values": [
            15.2,
            11.4,
            18.7
          ]
        }
      ],
      "kind": "bar",
      "note": "Different context lengths in last configuration; not a controlled direct speedup comparison."
    },
    {
      "title": "Context-length evaluation",
      "unit": "PPL",
      "labels": [
        "Eager 512",
        "Flash 512",
        "Continued 2048",
        "Scratch 2048"
      ],
      "series": [
        {
          "name": "512-token validation",
          "values": [
            49,
            49.4,
            43,
            48
          ]
        },
        {
          "name": "2048-token validation",
          "values": [
            65,
            64.8,
            39,
            44
          ]
        }
      ],
      "kind": "bar",
      "note": "Illustrative perplexity; lower is better."
    },
    {
      "title": "Greedy decoding latency",
      "unit": "seconds",
      "labels": [
        "32",
        "64",
        "128",
        "256"
      ],
      "series": [
        {
          "name": "Hugging Face",
          "values": [
            0.8,
            1.5,
            3,
            6
          ]
        },
        {
          "name": "vLLM",
          "values": [
            0.5,
            0.8,
            1.4,
            2.6
          ]
        }
      ],
      "kind": "line",
      "note": "Hypothetical elapsed time versus generated token count."
    },
    {
      "title": "Training wall-clock time",
      "unit": "minutes",
      "labels": [
        "Eager 512",
        "Flash 512"
      ],
      "series": [
        {
          "name": "Time",
          "values": [
            48,
            35
          ]
        }
      ],
      "kind": "bar",
      "note": "Synthetic matched-configuration comparison."
    }
  ],
  "m6": [
    {
      "title": "Proposed capstone: held-out comparison",
      "unit": "accuracy %",
      "labels": [
        "In-context A",
        "In-context B",
        "Fine-tuned A",
        "Fine-tuned B",
        "RAG extension"
      ],
      "series": [
        {
          "name": "Exact match",
          "values": [
            52,
            58,
            65,
            69,
            76
          ]
        }
      ],
      "kind": "bar",
      "note": "Hypothetical technical QA task; models, dataset and metric are proposed, not selected or evaluated."
    },
    {
      "title": "Proposed error analysis",
      "unit": "errors",
      "labels": [
        "Missing evidence",
        "Wrong reasoning",
        "Format mismatch"
      ],
      "series": [
        {
          "name": "In-context B",
          "values": [
            18,
            16,
            8
          ]
        },
        {
          "name": "Fine-tuned B",
          "values": [
            14,
            12,
            5
          ]
        }
      ],
      "kind": "bar",
      "note": "Illustrative breakdown for 100 examples, one primary error per incorrect response."
    }
  ]
};
