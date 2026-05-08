import { NextResponse } from "next/server";

const template = `[Personal Info]
Name: Jane Doe
Email: jane.doe@example.com
Phone: +1 555-0123
Location: San Francisco, CA
Website: janedoe.dev
LinkedIn: linkedin.com/in/janedoe
GitHub: github.com/janedoe

[Intro]
Frontend engineer focused on building fast, polished, user-centered products.

[Summary]
Product-minded software engineer with 5+ years of experience building responsive web applications, improving performance, and partnering across engineering, product, and design.

[About]
I enjoy translating product ideas into reliable digital experiences, balancing clean engineering with thoughtful UX, measurable outcomes, and strong cross-functional collaboration.

[Experience]
Company: Acme Corp
Position: Senior Frontend Engineer
StartDate: Jan 2022
EndDate: Present
Current: Yes
Location: Remote
Description:
- Led a redesign of the customer dashboard, improving task completion by 28%.
- Partnered with backend engineers to reduce page load time by 40%.

[Education]
Institution: State University
Degree: Bachelor of Science
FieldOfStudy: Computer Science
StartDate: Sep 2015
EndDate: May 2019
Current: No
Score: 3.8 GPA
Location: California, USA
Highlights: Dean's List, Final Year Project in Distributed Systems

[Projects]
Name: E-Commerce Platform
Description: Built a full-stack storefront with payments, authentication, and analytics.
Url: github.com/janedoe/ecommerce
Technologies: Next.js, Stripe, Prisma, PostgreSQL

[Skills]
Category: Programming
Skill: JavaScript, TypeScript, Python

[Skills]
Category: Tools
Skill: React, Next.js, Tailwind CSS, Figma

[Certifications]
Name: AWS Cloud Practitioner
Issuer: Amazon Web Services
Date: 2024
Url: https://aws.amazon.com/certification/`;

export async function GET() {
  return new NextResponse(template, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cv-template.txt"',
    },
  });
}
