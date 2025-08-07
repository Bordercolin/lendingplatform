import React from "react";


const codeStyle = "bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto";

export default function About() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen text-gray-800">
      <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
        Project Documentatie
      </h1>

     
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Overzicht</h2>
        <p className="mb-4">
          Dit project is een webapplicatie gebouwd met Next.js, TypeScript, en
          Tailwind CSS. Het bevat functies zoals gebruikersauthenticatie,
          dashboardbeheer en transactieverwerking. De applicatie maakt gebruik
          van een Strapi-backend voor gegevensbeheer.
        </p>
      </section>

    
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Projectstructuur</h2>
        <p className="mb-4">Het project volgt een modulaire structuur met de volgende hoofdmapindelingen:</p>
        <ul className="list-disc list-inside space-y-2">
         
          {[
            { name: "app", description: "Bevat de belangrijkste applicatiecomponenten en pagina's." },
            { name: "auth/", description: "Beheert authenticatie-gerelateerde pagina's en componenten." },
            { name: "api/", description: "Bevat API-routes." },
            { name: "dashboard/", description: "Bevat dashboard-gerelateerde pagina's en componenten." },
            { name: "fonts/", description: "Bevat aangepaste lettertypen." },
            { name: "globals.css", description: "Globale CSS-stijlen." },
            { name: "graphql/", description: "Bevat GraphQL-query's en -mutaties." },
            { name: "layout.tsx", description: "Hoofdlay-outcomponent." },
            { name: "page.tsx", description: "Hoofdpagina-component." },
            { name: "types/", description: "Bevat TypeScript-type-definities." },
            { name: "components", description: "Bevat herbruikbare UI-componenten." },
            { name: "data", description: "Bevat gegevens-gerelateerde services en acties." },
            { name: "lib", description: "Bevat hulpfuncties en bibliotheken." },
            { name: "public", description: "Bevat openbare assets zoals afbeeldingen en lettertypen." },
            { name: "middleware.ts", description: "Middleware voor het verwerken van verzoeken." },
          ].map((item, index) => (
            <li key={index}>
              <strong>{item.name}:</strong> {item.description}
            </li>
          ))}
        </ul>
      </section>

     
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Omgevingsvariabelen</h2>
        <p className="mb-4">
          Het project gebruikt omgevingsvariabelen voor configuratie-instellingen. Deze variabelen worden gedefinieerd in het <code>.env</code> bestand:
        </p>
        <pre className={codeStyle}>
          NEXT_PUBLIC_STRAPI_API_URL=https://eindoprdacht-programming-5-pgm-coliwill.onrender.com{"\n"}
          NEXT_PUBLIC_TEST_STRAPI_TOKEN=YOUR_STRAPI_TOKEN{"\n"}
          HOST=eindoprdacht-programming-5-pgm-coliwill.vercel.app
        </pre>
      </section>

  
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Authenticatie</h2>
        <p className="mb-4">
          Het project maakt gebruik van JWT-gebaseerde authenticatie. De JWT-token wordt opgeslagen in een cookie bij een succesvolle inlog. De middleware controleert de aanwezigheid van de JWT-token om verzoeken te verifiëren.
        </p>
        <p className="text-lg font-semibold">Login Actie</p>
        <pre className={codeStyle}>
          {"\"use server\";\nimport { z } from \"zod\";\nimport { cookies } from \"next/headers\";\nimport { loginUserService } from \"@/data/services/auth-service\";\n\nconst config = {\n  maxAge: 60 * 60 * 24 * 7,\n  path: \"/\",\n  domain: process.env.HOST ?? \"localhost\",\n  httpOnly: true,\n  secure: process.env.NODE_ENV === \"production\",\n};\n\nconst schemaLogin = z.object({\n  identifier: z.string().min(3).max(20),\n  password: z.string().min(6).max(100),\n});\n\nexport async function loginUserAction(prevState, formData) {\n  // handle login logic\n}\n"}
        </pre>
      </section>

      {/* Middleware */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Middleware</h2>
        <p className="mb-4">
          De middleware controleert op de JWT-token in de cookies en stuurt door naar de inlogpagina als de token niet aanwezig is.
        </p>
        <pre className={codeStyle}>
          {`import { NextResponse } from "next/server";\nimport type { NextRequest } from "next/server";\n\nexport async function middleware(request: NextRequest) {\n  const authToken = request.cookies.get("jwt")?.value;\n\n  if (!authToken) {\n    return NextResponse.redirect(new URL("/login", request.url));\n  }\n\n  // additional logic\n\n  return NextResponse.next();\n}`}
        </pre>
      </section>

 
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">GraphQL</h2>
        <p className="mb-4">
          Het project gebruikt GraphQL voor gegevensopvraging en -mutaties. De <code>graphql-request</code> bibliotheek wordt gebruikt om GraphQL-verzoeken te maken.
        </p>
        <p className="text-lg font-semibold">Voorbeeld Mutatie</p>
        <pre className={codeStyle}>
          {`import { gql } from "graphql-request";\n\nexport const UPDATE_TRANSACTION_STATUS = gql\`\n  mutation UpdateTransactionStatus($documentId: ID!, $return_status: ENUM_TRANSACTION_RETURN_STATUS!) {\n    updateTransaction(documentId: $documentId, data: { return_status: $return_status }) {\n      documentId\n      return_status\n    }\n  }\n\`;\n`}
        </pre>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Project Uitvoeren</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li><strong>Installeren:</strong> <code>npm install</code></li>
          <li><strong>Instellen van Omgevingsvariabelen:</strong> Zorg ervoor dat de variabelen in het <code>.env</code>-bestand zijn ingesteld.</li>
          <li><strong>Start de Ontwikkelserver:</strong> <code>npm run dev</code></li>
          <li><strong>Bouw het Project:</strong> <code>npm run build</code></li>
          <li><strong>Start de Productieserver:</strong> <code>npm start</code></li>
        </ol>
      </section>

 
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Conclusie</h2>
        <p>
          Deze documentatie biedt een overzicht van de projectstructuur, omgevingsvariabelen, authenticatie, GraphQL-gebruik, en instructies voor het uitvoeren van het project. Voor meer gedetailleerde informatie, raadpleeg de codeopmerkingen en de documentatie van Next.js, Strapi, en GraphQL.
        </p>
      </section>
    </div>
  );
}
