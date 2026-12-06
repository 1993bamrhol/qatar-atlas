import type {Locale} from "@/types";

export const CONTACT_EMAIL="contact@kovuneli.com";
export const PRIVACY_EMAIL="privacy@kovuneli.com";
export const institutionalCopy={
  en:{
    owner:"Owned and operated independently by Sameh Ahmed Bamrhool.",
    independence:"KOVUNELI is an independent knowledge initiative, not an official Qatari government website. It has no official affiliation, approval, partnership, endorsement or authorization from any Qatari government entity.",
    contact:"General and institutional inquiries",
    corrections:"Source corrections",
    privacy:"Privacy and data-rights requests",
    heading:"Ownership and contact"
  },
  ar:{
    owner:"يملك كوفونيلي ويديرها بصورة مستقلة سامح أحمد بامرحول.",
    independence:"كوفونيلي مبادرة معرفية مستقلة، وليست موقعًا حكوميًا قطريًا رسميًا. ولا تربطها بأي جهة حكومية قطرية علاقة انتساب أو موافقة أو شراكة أو تأييد أو تفويض رسمي.",
    contact:"الاستفسارات العامة والمؤسسية",
    corrections:"طلبات تصحيح المصادر",
    privacy:"الخصوصية وطلبات ممارسة حقوق البيانات",
    heading:"الملكية والتواصل"
  }
} as const satisfies Record<Locale,Record<string,string>>;
