import {describe,it,expect} from "vitest";
import {CONTACT_EMAIL,PRIVACY_EMAIL,institutionalCopy} from "@/lib/institutional-contact";
describe("institutional public contact",()=>{
  it("uses purpose-specific approved domain addresses",()=>{
    expect(CONTACT_EMAIL).toBe("contact@kovuneli.com");
    expect(PRIVACY_EMAIL).toBe("privacy@kovuneli.com");
  });
  it("provides complete bilingual independent ownership and contact copy",()=>{
    expect(Object.keys(institutionalCopy.en)).toEqual(Object.keys(institutionalCopy.ar));
    expect(institutionalCopy.en.owner).toContain("Sameh Ahmed Bamrhool");
    expect(institutionalCopy.ar.owner).toContain("سامح أحمد بامرحول");
    expect(institutionalCopy.en.independence).toContain("no official affiliation");
    expect(institutionalCopy.ar.independence).toContain("تفويض رسمي");
  });
});
