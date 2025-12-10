import { Button } from "@/components/ui/button";

interface Props {
  toggleEmail: () => void;
}

export default function SignupSocialButtons({ toggleEmail }: Props) {
  return (
    <>
      <Button variant="default" className="">
        Sign Up with Google
      </Button>
      <Button variant="default" className="">
        Sign Up with Github
      </Button>
      <span className="text-foreground-inverse">Or.</span>

      <Button variant="default" className="" onClick={toggleEmail}>
        Sign Up with Email
      </Button>
    </>
  );
}
