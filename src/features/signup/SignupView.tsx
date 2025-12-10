//* src/components/signup/SignupCard.tsx
"use client";

import { useState } from "react";
import SignupHeaderBar from "./components/SignupHeaderBar";
import SignupSocialButtons from "./components/SignupSocialButtons";
import SignupEmailForm from "./components/SignupEmailForm";
import SidebarPlan from "./components/SidebarPlan";
import FooterLinks from "./components/FooterLinks";

export default function SignupView() {
  const [openEmail, setOpenEmail] = useState(false);

  return (
    <>
      <div className="flex flex-col">
        <div className="mt-12  w-180 bg-[#5A5F73] overflow-hidden">
          <SignupHeaderBar />

          <div className="text-center py-10">
            <h2 className="text-[60px] font-bold">Free</h2>
            <p>Welcome to CodePen.</p>
          </div>

          <div className="grid grid-cols-[65fr_35fr] gap-1.5">
            <div className="bg-white px-4 py-4 ">
              <div className="flex flex-col gap-2">
                <SignupSocialButtons
                  toggleEmail={() => setOpenEmail(!openEmail)}
                />

                {openEmail && <SignupEmailForm />}

                <p className="text-foreground-inverse">
                  By signing up, you agree to CodePens Terms of Service , Code
                  of Conduct , and Privacy Policy .
                </p>
              </div>
            </div>

            <SidebarPlan />
          </div>
        </div>

        <FooterLinks />
      </div>
    </>
  );
}
