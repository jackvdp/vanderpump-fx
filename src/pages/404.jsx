import Button from "../components/Button";
import Meta from "../components/Meta";
import PageHero from "../components/PageHero";

export default function NotFound() {
  return (
    <>
      <Meta title="Page not found" description="This page doesn’t exist." />
      <PageHero tone="blush" title="This page has moved on" lead="The link may be old or mistyped. Try the home page, or have a look at our services.">
        <Button href="/">Go to the home page</Button>
        <Button href="/services/" variant="white">See our services</Button>
      </PageHero>
    </>
  );
}
