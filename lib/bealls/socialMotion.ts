import { FIGMA_LOOP_DURATION } from "@/lib/bealls/figmaLoop";
import type { FigmaMotionPreset } from "@/components/motion/FigmaAnimatedNode";

const loop = { repeat: Infinity } as const;

type SocialMotionRegistry = Record<
  string,
  FigmaMotionPreset | `reuse:${string}`
>;

export const socialMotionRegistry = {
    "154:14163": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                0,
                1,
                1
            ],
            scaleY: [
                0,
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1923,
                    0.5582,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1923,
                    0.5582,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14165": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3846,
                    0.4794,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3249,
                    0.4794,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14190": {
        initial: {
            x: 158.81
        },
        animate: {
            x: [
                158.81,
                158.81,
                0,
                0
            ]
        },
        transition: {
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4824,
                    0.6144,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14191": {
        initial: {
            opacity: 0,
            x: -69.555
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -69.555,
                -69.555,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5359,
                    0.538,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5227,
                    0.5609,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0.016,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14192": {
        initial: {
            opacity: 0,
            x: -69.555
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -69.555,
                -69.555,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5404,
                    0.5425,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5273,
                    0.5654,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0.016,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14193": {
        initial: {
            opacity: 0,
            x: -69.555
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -69.555,
                -69.555,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5492,
                    0.5513,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5361,
                    0.5742,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0.016,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14195": {
        initial: {
            opacity: 0,
            scaleX: 0.5,
            scaleY: -0.5
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            scaleX: [
                0.5,
                0.5,
                1,
                1
            ],
            scaleY: [
                -0.5,
                -0.5,
                -1,
                -1
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.563,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.599,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1.002
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.599,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1.002
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14197": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                0,
                1,
                1
            ],
            scaleY: [
                0,
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1305,
                    0.4964,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1305,
                    0.4964,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14199": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3228,
                    0.4176,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.2631,
                    0.4176,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14224": {
        initial: {
            opacity: 0,
            y: 237.875
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                237.875,
                237.875,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4964,
                    0.4985,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4824,
                    0.6536,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14226": {
        initial: {
            opacity: 0,
            x: -23.675
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -23.675,
                -23.675,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6033,
                    0.6054,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6012,
                    0.6759,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1.031
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14227": {
        initial: {
            opacity: 0,
            x: -23.675
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -23.675,
                -23.675,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6185,
                    0.6206,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6181,
                    0.6928,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1.031
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14230": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                0,
                1,
                1
            ],
            scaleY: [
                0,
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.0694,
                    0.4353,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.0694,
                    0.4353,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14232": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.2617,
                    0.3565,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.202,
                    0.3565,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14259": {
        initial: {
            opacity: 0,
            x: -75
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -75,
                -75,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5189,
                    0.521,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5086,
                    0.5967,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14262": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                1,
                1
            ],
            scaleY: [
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3659,
                    1
                ],
                ease: [
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3659,
                    1
                ],
                ease: [
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14264": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1923,
                    0.2871,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1326,
                    0.2871,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14287": {
        initial: {
            opacity: 0,
            x: -59.029
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -59.029,
                -59.029,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5013,
                    0.5034,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4082,
                    0.5334,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        0.999
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14288": {
        initial: {
            opacity: 0,
            x: -97.52
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -97.52,
                -97.52,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.509,
                    0.5111,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4372,
                    0.5609,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        0.999
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14289": {
        initial: {
            opacity: 0,
            x: -98.52
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -98.52,
                -98.52,
                -59.029,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5177,
                    0.5199,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4632,
                    0.4638,
                    0.589,
                    1
                ],
                ease: [
                    "linear",
                    "linear",
                    [
                        0,
                        0,
                        0,
                        0.999
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14318": {
        initial: {
            x: 159.055
        },
        animate: {
            x: [
                159.055,
                159.055,
                0,
                0
            ]
        },
        transition: {
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4157,
                    0.5492,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14319": {
        initial: {
            opacity: 0,
            x: 69.46
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                69.46,
                69.46,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5078,
                    0.5086,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4823,
                    0.5586,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        0.998
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14326": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                0,
                1,
                1
            ],
            scaleY: [
                0,
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1326,
                    0.4985,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1326,
                    0.4985,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14328": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3249,
                    0.4197,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.2652,
                    0.4197,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14348": {
        initial: {
            opacity: 0,
            rotate: -30,
            scaleX: 0.5,
            scaleY: -0.5
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            rotate: [
                -30,
                -30,
                0,
                0
            ],
            scaleX: [
                0.5,
                0.5,
                1,
                1
            ],
            scaleY: [
                -0.5,
                -0.5,
                -1,
                -1
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5613,
                    0.5634,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            rotate: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.562,
                    0.6273,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.722,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.6372,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.6372,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14349": {
        initial: {
            opacity: 0,
            rotate: 30,
            scaleX: 0.5,
            scaleY: -0.5
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            rotate: [
                30,
                30,
                0,
                0
            ],
            scaleX: [
                0.5,
                0.5,
                1,
                1
            ],
            scaleY: [
                -0.5,
                -0.5,
                -1,
                -1
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6038,
                    0.6058,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            rotate: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6033,
                    0.6596,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.722,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6033,
                    0.6784,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6033,
                    0.6784,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14350": {
        initial: {
            opacity: 0,
            x: -90
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -90,
                -90,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6259,
                    0.6289,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5517,
                    0.7234,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1.03,
                        0.58,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14351": {
        initial: {
            opacity: 0,
            x: -90
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -90,
                -90,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6613,
                    0.6644,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5872,
                    0.7589,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1.03,
                        0.58,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14352": {
        initial: {
            opacity: 0,
            x: -90
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -90,
                -90,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6999,
                    0.7029,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6257,
                    0.7974,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1.03,
                        0.58,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14359": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                0,
                1,
                1
            ],
            scaleY: [
                0,
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.0694,
                    0.4395,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1.002,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.0694,
                    0.4395,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1.002,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14361": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.2659,
                    0.3607,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.2062,
                    0.3607,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14370": {
        initial: {
            opacity: 0,
            rotate: 30,
            scaleX: 0.5,
            scaleY: -0.5
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            rotate: [
                30,
                30,
                0,
                0
            ],
            scaleX: [
                0.5,
                0.5,
                1,
                1
            ],
            scaleY: [
                -0.5,
                -0.5,
                -1,
                -1
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6012,
                    0.6033,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            rotate: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6008,
                    0.6577,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.722,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6008,
                    0.6767,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6008,
                    0.6767,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14371": {
        initial: {
            opacity: 0,
            x: 99,
            y: -0.01
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                99,
                99,
                -40,
                -40
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5078,
                    0.5086,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4082,
                    0.5582,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1.014
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14373": {
        initial: {
            opacity: 0,
            rotate: -30,
            scaleX: 0.5,
            scaleY: -0.5
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            rotate: [
                -30,
                -30,
                0,
                0
            ],
            scaleX: [
                0.5,
                0.5,
                1,
                1
            ],
            scaleY: [
                -0.5,
                -0.5,
                -1,
                -1
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5613,
                    0.5635,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            rotate: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.562,
                    0.629,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.722,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.6391,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5609,
                    0.6391,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.511,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14393": {
        initial: {
            scaleX: 0,
            scaleY: 0
        },
        animate: {
            scaleX: [
                0,
                1,
                1
            ],
            scaleY: [
                0,
                1,
                1
            ]
        },
        transition: {
            scaleX: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3659,
                    1
                ],
                ease: [
                    [
                        0,
                        0.663,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            scaleY: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.3659,
                    1
                ],
                ease: [
                    [
                        0,
                        0.663,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14395": {
        initial: {
            opacity: 0,
            y: 31.855
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            y: [
                31.855,
                31.855,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1923,
                    0.3464,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            y: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.1326,
                    0.2871,
                    1
                ],
                ease: "linear",
                ...loop
            }
        }
    },
    "154:14428": {
        initial: {
            x: 164.985
        },
        animate: {
            x: [
                164.985,
                164.985,
                0,
                0
            ]
        },
        transition: {
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4886,
                    0.6221,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0,
                        0,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14429": {
        initial: {
            opacity: 0,
            rotate: -135,
            x: -116.755
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            rotate: [
                -135,
                -135,
                0,
                0
            ],
            x: [
                -116.755,
                -116.755,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6592,
                    0.6612,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            rotate: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6391,
                    0.9428,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.521,
                        0.045,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6559,
                    0.9428,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.032,
                        0.842,
                        0.21,
                        1.018
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14430": {
        initial: {
            opacity: 0,
            x: 110
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                110,
                110,
                46.138,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.5078,
                    0.5092,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.4487,
                    0.4502,
                    0.5443,
                    1
                ],
                ease: [
                    "linear",
                    "linear",
                    [
                        0,
                        0.583,
                        0.114,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14432": {
        initial: {
            opacity: 0,
            x: -90
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -90,
                -90,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.7015,
                    0.7045,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6273,
                    0.799,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        1.03,
                        0.58,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14433": {
        initial: {
            opacity: 0,
            x: -90
        },
        animate: {
            opacity: [
                0,
                0,
                1,
                1
            ],
            x: [
                -90,
                -90,
                0,
                0
            ]
        },
        transition: {
            opacity: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6651,
                    0.6681,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0.5,
                        0,
                        0.5,
                        1
                    ],
                    "linear"
                ],
                ...loop
            },
            x: {
                duration: FIGMA_LOOP_DURATION,
                times: [
                    0,
                    0.6273,
                    0.799,
                    1
                ],
                ease: [
                    "linear",
                    [
                        0,
                        0.968,
                        0.58,
                        1
                    ],
                    "linear"
                ],
                ...loop
            }
        }
    },
    "154:14225": "reuse:154:14195",
    "154:14258": "reuse:154:14224",
    "154:14290": "reuse:154:14259",
    "154:14295": "reuse:154:14163",
    "154:14297": "reuse:154:14165",
} satisfies SocialMotionRegistry;
