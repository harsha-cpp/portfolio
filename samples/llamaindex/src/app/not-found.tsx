import { Button, Section, Text } from "@/components/ui";

export default function NotFound() {
  return (
    <main>
      <Section className="CallToAction" style={{ minHeight: "50vh", alignContent: "center" }}>
        <div className="CallToActionGrid">
          <div className="CallToActionContent">
            <Text variant="label" leftSquare rightSquare className="CallToActionLabel">
              404
            </Text>
            <div className="PortableTextTitle PortableTextTitleSize1 CallToActionHeader">
              <Text as="h1" variant="heading" size={1}>
                This page isn’t part of the clone
              </Text>
            </div>
            <Text size={2} className="CallToActionText">
              Only the homepage, Parse, Extract, Index, the three Solutions pages, Customers, About and Pricing were rebuilt.
            </Text>
            <ul className="CallToActionButtons">
              <li>
                <Button href="/" variant="secondary">
                  Back home
                </Button>
              </li>
              <li>
                <Button href="/pricing">See pricing</Button>
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </main>
  );
}
