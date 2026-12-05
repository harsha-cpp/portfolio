import { Text } from "@/components/ui";
import type { FaqItem } from "./Faq";

const P = ({ children }: { children: React.ReactNode }) => <Text size={3}>{children}</Text>;

const Ol = ({ items }: { items: string[] }) => (
  <ol className="List">
    {items.map((t) => (
      <li key={t} className="Text TextVariantParagraph TextVariantParagraphSizeBlog">
        <Text size={3}>{t}</Text>
      </li>
    ))}
  </ol>
);

export const FAQ_LEFT: FaqItem[] = [
  {
    question: "Is Parse Open Source?",
    answer: (
      <>
        <P>
          Parse is our commercial platform designed to automate document workflows, including agentic document parsing, extraction and
          indexing. It provides a generous provision of 10k free credits a month to all new users, but is not open source.
        </P>
        <P>
          Our open source projects, the framework and Workflows, provide AI builders with the foundational building blocks for creating AI apps.
          They include both low-level and high-level abstractions that can be deployed in just a few lines of code.
        </P>
      </>
    ),
  },
  {
    question: "How many credits does it cost to parse or extract one page?",
    answer: (
      <>
        <P>It depends on the modes or options selected.</P>
        <Ol items={["Basic Parsing: as low as 1 credit", "Layout-aware agentic parsing with LLMs or VLMs: higher credit cost for greater accuracy"]} />
        <P>
          Parse allows you to balance cost and accuracy and tweak settings without requiring retraining like traditional document
          processing solutions. We recommend testing new document types with different settings before configuring persistent pipelines.
        </P>
      </>
    ),
  },
];

export const FAQ_RIGHT: FaqItem[] = [
  {
    question: "Does Parse deploy on premises?",
    answer: (
      <>
        <P>
          Parse SaaS is hosted on a secure cloud tenant, with data encrypted in transit and at rest. Cached data is retained only for 48
          hours before permanently deletion (done to avoid additional costs as you experiment with various configurations). You have the
          option to turn caching OFF.
        </P>
        <P>
          For enterprises, we also offer deployment in private VPCs across all cloud providers, ensuring data never leaves your tenant.
          Parse is available on both the AWS and Microsoft Azure marketplaces.
        </P>
      </>
    ),
  },
  {
    question: "What compliance certifications does Parse have?",
    answer: (
      <>
        <P>Parse is certified for:</P>
        <Ol items={["SOC 2 Type II", "GDPR", "HIPAA"]} />
        <P>
          For more details, visit our <a href="https://harsha16x.dev/#interfaces">Trust Center</a>.
        </P>
      </>
    ),
  },
];
