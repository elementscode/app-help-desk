import { Request, Response, redirect, session } from "@elements/app";
import signin, { DemoLogin } from "./template";

const DEMO_LOGINS: DemoLogin[] = [
  { name: "Maya Okafor", email: "maya@example.com", role: "admin" },
  { name: "Sam Rivera", email: "sam@example.com", role: "agent" },
  { name: "Priya Natarajan", email: "priya@example.com", role: "agent" },
  { name: "Leo Fischer", email: "leo@example.com", role: "agent" },
];

export default function route(req: Request, res: Response) {
  if (session.isLoggedIn()) {
    redirect("/");
    return;
  }

  return new signin({
    demoLogins: DEMO_LOGINS,
    demoPassword: "demo",
  });
}
