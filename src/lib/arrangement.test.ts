import { describe, expect, it } from "vitest";
import { barSpans, formatSpan } from "@/lib/arrangement";

describe("barSpans", () => {
	it("enchaîne les sections à partir de la mesure 1", () => {
		expect(barSpans([4, 4, 4, 4])).toEqual([
			{ start: 1, end: 4 },
			{ start: 5, end: 8 },
			{ start: 9, end: 12 },
			{ start: 13, end: 16 },
		]);
	});

	it("décale toutes les sections suivantes quand une durée change", () => {
		expect(barSpans([4, 8, 4, 4]).map((span) => span.start)).toEqual([
			1, 5, 13, 17,
		]);
	});

	it("refuse une durée qui n'est pas un entier positif", () => {
		expect(() => barSpans([4, 0])).toThrow(/nombre entier/);
		expect(() => barSpans([2.5])).toThrow(/nombre entier/);
	});
});

describe("formatSpan", () => {
	it("écrit une plage, ou une seule mesure", () => {
		expect(formatSpan({ start: 5, end: 12 })).toBe("5–12");
		expect(formatSpan({ start: 3, end: 3 })).toBe("3");
	});
});
