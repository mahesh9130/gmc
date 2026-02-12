import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { email } = req.body;

    // TODO: Save to database, send to Mailchimp, etc.
    console.log("New subscriber:", email);

    return res.status(200).json({ message: "Email received" });
  }

  res.status(405).json({ message: "Method not allowed" });
}
