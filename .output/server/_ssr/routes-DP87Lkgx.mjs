import { a as __toESM } from "../_runtime.mjs";
import { n as AnimatePresence } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DP87Lkgx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var curtain_left_default = "/assets/curtain-left-87C4D8bh.jpg";
var doors_default = "/assets/doors-CJ85feBX.jpg";
var ballroom_default = "/assets/ballroom-B8DrtA60.jpg";
function Monogram({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 200 200",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "mg",
				x1: "0",
				y1: "0",
				x2: "1",
				y2: "1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "var(--gold-deep)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "45%",
						stopColor: "var(--gold-light)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "var(--gold)"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				fill: "none",
				stroke: "url(#mg)",
				strokeWidth: "1.2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "100",
						cy: "105",
						r: "62",
						opacity: "0.6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "100",
						cy: "105",
						r: "55",
						opacity: "0.35"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M78 43 L86 33 L94 43 L102 31 L110 43 L118 33 L126 43",
						strokeWidth: "1.6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M78 43 h48",
						strokeWidth: "1.6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M62 150 q38 22 76 0",
						opacity: "0.7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M62 150 q-6 -14 4 -22",
						opacity: "0.7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M138 150 q6 -14 -4 -22",
						opacity: "0.7"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "100",
				y: "122",
				textAnchor: "middle",
				fill: "url(#mg)",
				fontFamily: "Cinzel, serif",
				fontSize: "46",
				letterSpacing: "4",
				children: "E A"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "100",
				y: "122",
				textAnchor: "middle",
				fill: "var(--gold)",
				fontFamily: "Cinzel, serif",
				fontSize: "46",
				opacity: "0.25",
				children: "|"
			})
		]
	});
}
var EASE_FABRIC = [
	.16,
	.84,
	.28,
	1
];
function CurtainGate({ stage, onAdvance }) {
	const curtainsOpen = stage >= 1;
	const doorsOpen = stage >= 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		className: "fixed inset-0 z-40 overflow-hidden bg-[oklch(0.18_0.03_60)] select-none",
		style: { perspective: 1400 },
		onClick: stage < 2 ? onAdvance : void 0,
		initial: { opacity: 1 },
		animate: { opacity: doorsOpen ? 0 : 1 },
		transition: {
			duration: 1.4,
			delay: doorsOpen ? 1.9 : 0
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
				src: ballroom_default,
				alt: "Salle de bal du palais illuminée par des lustres en cristal",
				width: 1024,
				height: 1408,
				className: "absolute inset-0 h-full w-full object-cover",
				animate: { scale: doorsOpen ? 1.35 : 1.02 },
				transition: {
					duration: 3,
					ease: "easeInOut"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent,oklch(0.15_0.02_60/0.75))]" }),
			[0, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute top-0 h-full w-1/2 shadow-elegant",
				style: {
					left: side === 0 ? 0 : "50%",
					transformOrigin: side === 0 ? "left center" : "right center",
					transformStyle: "preserve-3d",
					backgroundImage: `url(${doors_default})`,
					backgroundSize: "200% 100%",
					backgroundPosition: side === 0 ? "left center" : "right center"
				},
				animate: {
					rotateY: doorsOpen ? side === 0 ? 88 : -88 : 0,
					filter: doorsOpen ? "brightness(0.65)" : "brightness(1)"
				},
				transition: {
					duration: 2.2,
					ease: [
						.42,
						0,
						.2,
						1
					]
				}
			}, side)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "pointer-events-none absolute top-0 left-1/2 h-full w-40 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,oklch(0.95_0.09_88/0.9),transparent)] blur-2xl",
				animate: { opacity: doorsOpen ? 1 : curtainsOpen ? .55 : .25 },
				transition: { duration: 1.6 }
			}),
			[0, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				className: "absolute top-0 h-full w-[56%]",
				style: {
					left: side === 0 ? 0 : "auto",
					right: side === 1 ? 0 : "auto",
					transformOrigin: side === 0 ? "left center" : "right center"
				},
				animate: curtainsOpen ? {
					x: side === 0 ? "-88%" : "88%",
					scaleX: .72,
					skewY: side === 0 ? 1.2 : -1.2
				} : {
					x: "0%",
					scaleX: 1,
					skewY: 0
				},
				transition: {
					duration: 3,
					ease: EASE_FABRIC
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: curtain_left_default,
					alt: "",
					width: 640,
					height: 1408,
					className: "h-full w-full object-cover",
					style: { transform: side === 1 ? "scaleX(-1)" : void 0 }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,oklch(0.3_0.03_60/0.35),transparent_35%,transparent_70%,oklch(0.3_0.03_60/0.3))]" })]
			}, `c${side}`)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: stage === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				className: "absolute inset-0 flex flex-col items-center justify-center gap-8 px-8 text-center",
				style: { background: "radial-gradient(ellipse at 50% 50%, oklch(0.2 0.03 60 / 0.62) 0%, oklch(0.18 0.02 60 / 0.32) 65%, transparent 100%)" },
				exit: {
					opacity: 0,
					scale: 1.06
				},
				transition: { duration: 1 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 18
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: 1.4,
							delay: .3
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monogram, { className: "h-36 w-36 drop-shadow-[0_0_28px_oklch(0.85_0.09_88/0.55)]" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
						type: "button",
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: 1,
							delay: .9
						},
						className: "glow-gold rounded-full border border-[color-mix(in_oklab,var(--gold)_55%,transparent)] bg-wine/90 px-7 py-3 font-serif text-base tracking-wide text-gold-light backdrop-blur-sm",
						children: "Appuyez pour voir l'invitation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							duration: 1.4,
							delay: 1.3
						},
						className: "font-serif text-xl leading-relaxed text-gold-light italic drop-shadow-[0_2px_10px_oklch(0.18_0.02_60/0.9)]",
						children: [
							"Ouvrez la porte",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"d'un moment inoubliable"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						className: "animate-soft-pulse h-7 w-7 text-gold-light",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "1.4",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M12 4v13",
							strokeLinecap: "round"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M7 12l5 5 5-5",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})]
					})
				]
			}, "intro") }),
			stage === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: {
					delay: 2.4,
					duration: 1.2
				},
				className: "absolute bottom-16 left-1/2 -translate-x-1/2 font-display text-xs tracking-[0.4em] text-gold-light uppercase",
				children: "Appuyez encore"
			})
		]
	}, "gate") });
}
var venue_default = "/assets/venue-DQdYeI_A.jpg";
var reception_default = "/assets/reception-lHoEqbLC.jpg";
var seal_default = "/assets/seal-Bh5JJQRZ.png";
var dress_groom_default = "/assets/dress-groom-CT5H-rd_.png";
var dress_bride_default = "/assets/dress-bride-B_auwwsH.png";
function Reveal({ children, delay = 0, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: {
			opacity: 0,
			y: 26,
			scale: .97
		},
		whileInView: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		viewport: {
			once: true,
			amount: .3
		},
		transition: {
			duration: 1.1,
			delay,
			ease: [
				.22,
				.7,
				.3,
				1
			]
		},
		children
	});
}
function SectionTitle({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-script text-gold-gradient text-5xl leading-tight",
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "gold-rule w-40" })]
	});
}
function Ornament() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 160 24",
		className: "h-6 w-40 text-gold",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 12h50" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M106 12h50" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M80 4c-8 0-14 4-14 8s6 8 14 8 14-4 14-8-6-8-14-8z",
					opacity: "0.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M66 12h-6M100 12h6" })
			]
		})
	});
}
var PALETTE = [
	{
		name: "Ivoire",
		value: "oklch(0.97 0.012 90)"
	},
	{
		name: "Crème",
		value: "oklch(0.93 0.035 90)"
	},
	{
		name: "Champagne",
		value: "oklch(0.85 0.075 88)"
	},
	{
		name: "Bordeaux",
		value: "oklch(0.38 0.13 20)"
	},
	{
		name: "Noir",
		value: "oklch(0.16 0.01 60)"
	}
];
var INSPIRATION = {
	monsieur: {
		title: "Monsieur",
		lines: [
			"Smoking noir ou costume sombre",
			"Nœud papillon & pochette claire",
			"Souliers vernis"
		]
	},
	madame: {
		title: "Madame",
		lines: [
			"Robe longue de soirée",
			"Tons champagne, ivoire ou bordeaux",
			"Élégance discrète et lumineuse"
		]
	}
};
function DressCode() {
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detail = selected ? INSPIRATION[selected] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col items-center gap-8 bg-background px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "flex flex-col items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monogram, { className: "h-16 w-16" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl tracking-[0.28em] text-gold-deep uppercase sm:text-4xl",
						children: "Dress Code"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "gold-rule w-40" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "max-w-xs font-serif text-lg leading-relaxed text-muted-foreground italic",
						children: [
							"Votre élégance",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"sublimera notre journée"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				className: "w-full max-w-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 items-end gap-2 sm:gap-6",
					children: ["monsieur", "madame"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelected((s) => s === key ? null : key),
						"aria-pressed": selected === key,
						"aria-label": `Inspirations ${INSPIRATION[key].title}`,
						className: `group relative rounded-2xl p-2 transition-all ${selected === key ? "bg-secondary/70 ring-1 ring-gold/50" : "hover:bg-secondary/50"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: key === "monsieur" ? dress_groom_default : dress_bride_default,
							alt: key === "monsieur" ? "Silhouette masculine en smoking noir" : "Silhouette féminine en robe longue champagne",
							width: 640,
							height: 1280,
							loading: "lazy",
							className: "h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
						})
					}, key))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: .15,
				className: "flex flex-col items-center gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "max-w-xs font-serif text-base leading-relaxed text-muted-foreground italic",
					children: [
						"Choisissez une silhouette",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"pour découvrir les inspirations"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex items-center gap-4",
					children: PALETTE.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						title: c.name,
						"aria-label": c.name,
						className: "block h-8 w-8 rounded-full border border-gold/50 shadow-[0_4px_10px_oklch(0.55_0.09_70/0.25)] sm:h-9 sm:w-9",
						style: { backgroundColor: c.value }
					}) }, c.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
				mode: "wait",
				children: detail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 14
					},
					animate: {
						opacity: 1,
						y: 0
					},
					exit: {
						opacity: 0,
						y: -10
					},
					transition: {
						duration: .6,
						ease: [
							.22,
							.7,
							.3,
							1
						]
					},
					className: "shadow-elegant w-full max-w-md rounded-2xl border border-gold/30 bg-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-script text-3xl text-gold-deep",
							children: detail.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "gold-rule mx-auto my-3 block w-24" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex flex-col gap-1",
							children: detail.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "font-serif text-lg text-foreground/80",
								children: l
							}, l))
						})
					]
				}, detail.title)
			})
		]
	});
}
var PROGRAM = [
	{
		time: "16:00",
		label: "Accueil",
		sub: "des invités"
	},
	{
		time: "17:00",
		label: "Cérémonie",
		sub: "laïque"
	},
	{
		time: "18:30",
		label: "Cocktail",
		sub: "& photos"
	},
	{
		time: "20:00",
		label: "Dîner",
		sub: "royal"
	},
	{
		time: "22:00",
		label: "Pièce montée",
		sub: "& discours"
	},
	{
		time: "23:00",
		label: "Soirée",
		sub: "dansante"
	}
];
function Invitation() {
	const [sealOpen, setSealOpen] = (0, import_react.useState)(false);
	const [guests, setGuests] = (0, import_react.useState)(2);
	const [sent, setSent] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: ballroom_default,
						alt: "Salle de réception dorée avec lustres en cristal",
						width: 1024,
						height: 1408,
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,oklch(0.2_0.03_60/0.35),oklch(0.12_0.02_60/0.85))]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						className: "relative flex flex-col items-center gap-6",
						initial: {
							opacity: 0,
							scale: .9
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						transition: {
							duration: 1.8,
							ease: [
								.22,
								.7,
								.3,
								1
							]
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monogram, { className: "h-44 w-44 drop-shadow-[0_0_36px_oklch(0.85_0.09_88/0.5)]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-script text-6xl text-gold-light drop-shadow-[0_2px_18px_oklch(0.2_0.02_60/0.7)]",
								children: "Elif & Ahmed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-sm font-serif text-lg leading-relaxed text-gold-light/90",
								children: "Nous avons l'immense joie de vous inviter à célébrer notre mariage"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xs tracking-[0.45em] text-gold-light/70 uppercase",
								children: "La Marsa · Tunis"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative flex flex-col items-center gap-8 bg-background px-6 py-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-md font-serif text-xl leading-relaxed text-foreground/85 italic",
						children: "Nous avons hâte de partager avec vous ce moment unique qui marquera le début de notre nouvelle vie."
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .15,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-3xl text-gold",
							children: "♡"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .25,
						className: "flex flex-col items-center gap-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-lg text-gold-deep italic",
								children: sealOpen ? "Nous vous attendons" : "Touchez le sceau pour découvrir la date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
								type: "button",
								onClick: () => setSealOpen(true),
								whileTap: { scale: .94 },
								className: "relative",
								"aria-label": "Découvrir la date du mariage",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
									src: seal_default,
									alt: "Sceau de cire doré",
									width: 512,
									height: 512,
									loading: "lazy",
									className: "h-36 w-36 drop-shadow-[0_16px_30px_oklch(0.55_0.09_70/0.4)]",
									animate: sealOpen ? {
										scale: .6,
										opacity: 0,
										y: -14
									} : {
										scale: 1,
										opacity: 1
									},
									transition: { duration: .9 }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: false,
								animate: sealOpen ? {
									opacity: 1,
									y: 0,
									height: "auto"
								} : {
									opacity: 0,
									y: 14
								},
								transition: {
									duration: 1,
									delay: sealOpen ? .4 : 0
								},
								className: "overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-3xl tracking-[0.2em] text-gold-deep",
									children: "05 JUIN 2027"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 font-serif text-lg text-muted-foreground",
									children: "Samedi · 16h00"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col items-center gap-8 bg-secondary px-6 py-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Le Lieu" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: venue_default,
							alt: "Façade illuminée du Palais Royal Hôtel & Spa au crépuscule",
							width: 1024,
							height: 640,
							loading: "lazy",
							className: "shadow-elegant h-56 w-full max-w-md rounded-xl border border-gold/40 object-cover"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .2,
						className: "flex flex-col items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-script text-4xl text-gold-deep",
								children: "Le Palais Royal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-lg text-muted-foreground italic",
								children: "Hôtel & Spa"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-lg text-foreground/80",
								children: "La Marsa, Tunis"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://maps.google.com/?q=La+Marsa+Tunis",
								target: "_blank",
								rel: "noreferrer",
								className: "mt-4 rounded-full border border-gold px-6 py-2 font-display text-[0.7rem] tracking-[0.25em] text-gold-deep uppercase transition-colors hover:bg-gold/10",
								children: "Voir l'itinéraire"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: reception_default,
							alt: "Table de réception dressée avec roses blanches et bougies",
							width: 1024,
							height: 640,
							loading: "lazy",
							className: "shadow-elegant h-44 w-full max-w-md rounded-xl border border-gold/40 object-cover"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col items-center gap-10 bg-background px-6 py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Le Programme" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "relative w-full max-w-sm space-y-8 border-l border-gold/40 pl-8",
					children: PROGRAM.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .06,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute top-1 -left-[3.05rem] flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-card font-display text-[0.6rem] text-gold-deep",
									children: String(i + 1).padStart(2, "0")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm tracking-[0.2em] text-gold-deep",
									children: item.time
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-serif text-xl text-foreground",
									children: item.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-serif text-base text-muted-foreground italic",
									children: item.sub
								})
							]
						})
					}, item.time))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DressCode, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col items-center gap-8 bg-secondary px-6 py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "flex flex-col items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monogram, { className: "h-24 w-24" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl tracking-[0.3em] text-gold-deep",
								children: "RSVP"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center font-serif text-lg text-muted-foreground",
								children: "Merci de confirmer votre présence avant le 15 mai 2027"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .1,
						className: "w-full max-w-md",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex flex-col gap-4 rounded-2xl border border-gold/30 bg-card p-6 shadow-elegant",
							onSubmit: (e) => {
								e.preventDefault();
								setSent(true);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									placeholder: "Nom complet",
									className: "rounded-lg border border-input bg-background px-4 py-3 font-serif text-lg outline-none focus:border-gold"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									placeholder: "Email / Téléphone",
									className: "rounded-lg border border-input bg-background px-4 py-3 font-serif text-lg outline-none focus:border-gold"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "flex flex-col gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "font-serif text-base text-muted-foreground",
											children: "Serez-vous présent(e) ?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 font-serif text-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "presence",
												defaultChecked: true,
												className: "accent-[var(--gold)]"
											}), "Oui, avec plaisir"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 font-serif text-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "presence",
												className: "accent-[var(--gold)]"
											}), "Non, avec regret"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between rounded-lg border border-input bg-background px-4 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-serif text-base text-muted-foreground",
										children: "Nombre de personnes"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Retirer une personne",
												onClick: () => setGuests((g) => Math.max(1, g - 1)),
												className: "text-xl text-gold-deep",
												children: "−"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-lg",
												children: guests
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Ajouter une personne",
												onClick: () => setGuests((g) => Math.min(10, g + 1)),
												className: "text-xl text-gold-deep",
												children: "+"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									placeholder: "Un message pour nous ?",
									className: "rounded-lg border border-input bg-background px-4 py-3 font-serif text-lg outline-none focus:border-gold"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "glow-gold rounded-full bg-[image:var(--gradient-gold)] px-6 py-3 font-display text-xs tracking-[0.25em] text-[oklch(0.25_0.03_60)] uppercase transition-transform hover:scale-[1.02]",
									children: sent ? "Merci infiniment ♡" : "Confirmer ma présence"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .2,
						className: "flex flex-col items-center gap-3 pt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-script text-4xl text-gold-deep",
								children: "Elif & Ahmed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-[0.65rem] tracking-[0.35em] text-muted-foreground uppercase",
								children: "05 · 06 · 2027"
							})
						]
					})
				]
			})
		]
	});
}
function MusicToggle({ muted, onToggle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: onToggle,
		"aria-label": muted ? "Activer la musique" : "Couper la musique",
		className: "fixed top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-card/80 text-gold-deep shadow-elegant backdrop-blur-md transition-colors hover:bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 24 24",
			className: "h-5 w-5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4 9v6h4l5 4V5L8 9H4z",
				strokeLinejoin: "round"
			}), muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M17 9l4 6M21 9l-4 6",
				strokeLinecap: "round"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M16.5 8.5a5 5 0 010 7",
				strokeLinecap: "round"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M19 6a8.5 8.5 0 010 12",
				strokeLinecap: "round"
			})] })]
		})
	});
}
/**
* Original, generated orchestral-style ambient pad (Web Audio API).
* A slow chord progression with soft string-like detuned voices, so the
* experience ships with music without bundling third-party audio.
*/
var PROGRESSION = [
	[
		174.61,
		220,
		261.63,
		349.23
	],
	[
		130.81,
		196,
		261.63,
		329.63
	],
	[
		146.83,
		220,
		293.66,
		349.23
	],
	[
		116.54,
		174.61,
		233.08,
		293.66
	]
];
function useAmbientMusic() {
	const [muted, setMuted] = (0, import_react.useState)(true);
	const [ready, setReady] = (0, import_react.useState)(false);
	const ctxRef = (0, import_react.useRef)(null);
	const masterRef = (0, import_react.useRef)(null);
	const timerRef = (0, import_react.useRef)(null);
	const playChord = (0, import_react.useCallback)((index) => {
		const ctx = ctxRef.current;
		const master = masterRef.current;
		if (!ctx || !master) return;
		const now = ctx.currentTime;
		PROGRESSION[index % PROGRESSION.length].forEach((freq, i) => {
			[0, 3.5].forEach((detune) => {
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.type = i === 0 ? "sine" : "triangle";
				osc.frequency.value = freq;
				osc.detune.value = detune;
				const peak = .1 / (i + 1.4);
				gain.gain.setValueAtTime(1e-4, now);
				gain.gain.exponentialRampToValueAtTime(peak, now + 1.8);
				gain.gain.exponentialRampToValueAtTime(1e-4, now + 6);
				osc.connect(gain).connect(master);
				osc.start(now);
				osc.stop(now + 6.2);
			});
		});
	}, []);
	const start = (0, import_react.useCallback)(() => {
		if (typeof window === "undefined") return;
		if (!ctxRef.current) {
			const Ctx = window.AudioContext ?? window.webkitAudioContext;
			if (!Ctx) return;
			const ctx = new Ctx();
			const master = ctx.createGain();
			const filter = ctx.createBiquadFilter();
			filter.type = "lowpass";
			filter.frequency.value = 1400;
			master.gain.value = 0;
			master.connect(filter).connect(ctx.destination);
			ctxRef.current = ctx;
			masterRef.current = master;
			setReady(true);
		}
		const ctx = ctxRef.current;
		ctx.resume();
		masterRef.current.gain.linearRampToValueAtTime(.5, ctx.currentTime + 2);
		if (timerRef.current) return;
		let step = 0;
		playChord(step);
		timerRef.current = setInterval(() => {
			step += 1;
			playChord(step);
		}, 5200);
	}, [playChord]);
	const toggle = (0, import_react.useCallback)(() => {
		setMuted((wasMuted) => {
			if (wasMuted) {
				start();
				return false;
			}
			const ctx = ctxRef.current;
			if (ctx && masterRef.current) masterRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + .6);
			return true;
		});
	}, [start]);
	(0, import_react.useEffect)(() => () => {
		if (timerRef.current) clearInterval(timerRef.current);
		ctxRef.current?.close();
	}, []);
	return {
		muted,
		toggle,
		start,
		ready
	};
}
function Index() {
	const [stage, setStage] = (0, import_react.useState)(0);
	const [gateDone, setGateDone] = (0, import_react.useState)(false);
	const { muted, toggle, start } = useAmbientMusic();
	const advance = (0, import_react.useCallback)(() => {
		if (muted) start();
		setStage((s) => {
			if (s >= 2) return s;
			const next = s + 1;
			if (next === 2) window.setTimeout(() => setGateDone(true), 3600);
			return next;
		});
	}, [muted, start]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicToggle, {
				muted,
				onToggle: toggle
			}),
			stage === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invitation, {}),
			!gateDone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CurtainGate, {
				stage,
				onAdvance: advance
			})
		]
	});
}
//#endregion
export { Index as component };
