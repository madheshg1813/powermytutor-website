import { branchAddon, day, faqs, plans, tools, trialDays } from './content';
import { features } from './features';
import { audiences, guides } from './guides';
import { site } from './site';

/** A short plain-text summary for AI crawlers, built from the same content as the page. */
export const llms = () =>
  new Response(
    [
      `# ${site.name}`,
      `> ${site.description}`,
      `Academy management software for tuition centers, coaching institutes, schools, and sports, music, dance, martial arts, art, chess, abacus and yoga academies. Tuition and schools track marks; the other activities track levels, belts or grades. Owners, teachers and parents each have their own login. It runs in the browser on a phone or laptop.`,
      `## Features`,
      ...day.map((d) => `- **${d.label}:** ${d.text}`),
      ...tools.map((t) => `- **${t.title}:** ${t.text}`),
      `## Pricing (US dollars)`,
      ...plans.map((p) => `- **${p.name}:** $${p.monthly} a month or $${p.yearly} a year, ${p.students ? `up to ${p.students} active students` : 'no student limit'}`),
      `- **Free trial:** ${trialDays} days on any plan, no card needed`,
      `- **Extra branch:** ${branchAddon}`,
      `## FAQ`,
      ...faqs.map((f) => `- **${f.q}** ${f.a}`),
      `## Links`,
      `- [Home](${site.url}/)`,
      `- [All features](${site.url}/features)`,
      ...features.map((f) => `- [${f.label}](${site.url}${f.href}): ${f.text}`),
      ...audiences.map((a) => `- [For ${a.label.toLowerCase()}](${site.url}${a.href}): ${a.text}`),
      `- [Demo video](${site.url}/demo): a 79-second tour of the app, recorded with a sample tuition center`,
      `- [All guides](${site.url}/guides)`,
      ...guides.map((g) => `- [Guide: ${g.label}](${site.url}${g.href}): ${g.text}`),
      `- [Free templates](${site.url}/templates): attendance register, marks sheet, fee tracker and student list`,
      `- [Pricing](${site.url}/pricing)`,
      `- [Sign up](${site.signupUrl})`,
      `- [Log in](${site.loginUrl})`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
