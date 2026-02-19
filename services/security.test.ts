import { expect, test } from "bun:test";
import { escapeHtml } from "./security";

test("escapeHtml escapes special characters", () => {
    expect(escapeHtml("<script>alert('XSS')</script>")).toBe("&lt;script&gt;alert(&#039;XSS&#039;)&lt;/script&gt;");
    expect(escapeHtml('f & b " q')).toBe("f &amp; b &quot; q");
});

test("escapeHtml handles empty string", () => {
    expect(escapeHtml("")).toBe("");
});

test("escapeHtml handles string without special characters", () => {
    expect(escapeHtml("hello world")).toBe("hello world");
});
