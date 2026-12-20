import type { Metadata } from "next";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  buttonClasses,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Access Restricted",
  description: "Your current ECOCRAFT role does not have access to this page.",
};

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto w-full max-w-xl py-8 sm:py-14">
      <Card variant="surface" padding="lg" className="shadow-elevated">
        <CardHeader>
          <div className="mb-2">
            <Badge variant="warning" size="md" dot>
              Access Restricted
            </Badge>
          </div>
          <CardTitle className="ec-h1">
            You do not have permission to view this area
          </CardTitle>
          <CardDescription className="mt-2">
            This section requires a different ECOCRAFT account role. Return to
            the homepage or sign in with an authorized account.
          </CardDescription>
        </CardHeader>

        <CardFooter className="mt-8 flex-wrap gap-3">
          <Link
            href="/"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            Back to Home
          </Link>

          <form action={logoutAction}>
            <Button type="submit" variant="outline" size="md">
              Switch account
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
