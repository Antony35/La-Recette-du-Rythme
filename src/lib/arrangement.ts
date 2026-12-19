/**
 * Calcul des mesures d'un `arrange()` de Strudel, pour la frise de la 7.3.
 * Pur : aucun accès au runtime Astro, donc testable tel quel.
 */

export interface BarSpan {
	/** Première mesure de la section, comptée à partir de 1. */
	start: number;
	/** Dernière mesure de la section, incluse. */
	end: number;
}

/**
 * [4, 8, 4, 4] → mesures 1–4, 5–12, 13–16, 17–20.
 *
 * C'est la règle que l'apprenant doit appliquer de tête : une section
 * commence à « 1 + la somme des durées d'avant ». Une durée qui n'est pas un
 * entier positif lève une erreur : la frise compte en mesures entières, et
 * une demi-mesure la rendrait fausse sans rien signaler.
 */
export const barSpans = (durations: number[]): BarSpan[] => {
	let start = 1;

	return durations.map((bars) => {
		if (!Number.isInteger(bars) || bars < 1) {
			throw new Error(
				`Une section doit durer un nombre entier de mesures, pas ${bars}.`,
			);
		}

		const span = { start, end: start + bars - 1 };
		start += bars;
		return span;
	});
};

/** « 1–4 », ou « 3 » pour une section d'une seule mesure. */
export const formatSpan = ({ start, end }: BarSpan) =>
	start === end ? `${start}` : `${start}–${end}`;
