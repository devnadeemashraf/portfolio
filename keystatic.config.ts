import { config, fields, collection, singleton } from '@keystatic/core';
import { block, wrapper } from '@keystatic/core/content-components';

// Local files in development. Set NEXT_PUBLIC_KEYSTATIC_STORAGE=github in Vercel to edit via GitHub.
const useGithub = process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github';

/** Custom MDX blocks shared by projects and build logs. */
const components = {
  Decision: block({
    label: 'Decision',
    schema: {
      chose: fields.text({ label: 'Chose', multiline: true }),
      considered: fields.text({
        label: 'Over (optional)',
        description: 'The alternatives you weighed and why each lost, e.g. "Redis locks (extra moving part), a queue (more latency)".',
        multiline: true,
      }),
      because: fields.text({ label: 'Because', multiline: true }),
      tradeoff: fields.text({ label: 'Trade-off', multiline: true }),
    },
  }),
  Code: block({
    label: 'Code',
    schema: {
      filename: fields.text({ label: 'File name (optional)' }),
      code: fields.text({ label: 'Code', multiline: true }),
    },
  }),
  Figure: block({
    label: 'Figure',
    schema: {
      src: fields.image({
        label: 'Image',
        directory: 'public/figures',
        publicPath: '/figures/',
      }),
      alt: fields.text({ label: 'Alt text' }),
      caption: fields.text({ label: 'Caption' }),
    },
  }),
  Metrics: block({
    label: 'Metrics',
    schema: {
      items: fields.array(
        fields.object({
          value: fields.text({ label: 'Value (e.g. 0 oversells)' }),
          label: fields.text({ label: 'What it measures', multiline: true }),
        }),
        { label: 'Metrics', itemLabel: (p) => p.fields.value.value },
      ),
    },
  }),
  Callout: wrapper({
    label: 'Callout (gotcha, lesson, note)',
    description: 'A short aside: the bug that bit you, the rule you took away, or context.',
    schema: {
      kind: fields.select({
        label: 'Kind',
        options: [
          { label: 'Gotcha (what bit me)', value: 'gotcha' },
          { label: 'Lesson (the rule I took away)', value: 'lesson' },
          { label: 'Note', value: 'note' },
        ],
        defaultValue: 'gotcha',
      }),
    },
  }),
  BuildTimeline: block({
    label: 'Build timeline (dev-log entries)',
    description: 'The build as dated entries, oldest first. Usually from the commit history.',
    schema: {
      caption: fields.text({ label: 'Caption (optional)' }),
      items: fields.array(
        fields.object({
          when: fields.text({ label: 'When (e.g. Day 3, Week 2, 12 Nov)' }),
          what: fields.text({ label: 'What happened', multiline: true }),
        }),
        { label: 'Entries', itemLabel: (p) => `${p.fields.when.value} · ${p.fields.what.value}` },
      ),
    },
  }),
  Compare: block({
    label: 'Before / after',
    description: 'One row per measurement. Say how you measured it in the caption.',
    schema: {
      beforeLabel: fields.text({ label: 'Before column', defaultValue: 'Before' }),
      afterLabel: fields.text({ label: 'After column', defaultValue: 'After' }),
      rows: fields.array(
        fields.object({
          metric: fields.text({ label: 'Measure (e.g. p95 latency)' }),
          before: fields.text({ label: 'Before' }),
          after: fields.text({ label: 'After' }),
        }),
        { label: 'Rows', itemLabel: (p) => `${p.fields.metric.value}: ${p.fields.before.value} → ${p.fields.after.value}` },
      ),
      caption: fields.text({ label: 'How it was measured', multiline: true }),
    },
  }),
  Flow: block({
    label: 'Flow diagram',
    schema: {
      caption: fields.text({ label: 'Caption' }),
      nodes: fields.array(
        fields.object({
          title: fields.text({ label: 'Title' }),
          note: fields.text({ label: 'Note (mono, short)' }),
          highlight: fields.checkbox({ label: 'Highlight' }),
        }),
        { label: 'Nodes (left to right, top to bottom)', itemLabel: (p) => p.fields.title.value },
      ),
    },
  }),
};

export default config({
  storage: useGithub
    ? { kind: 'github', repo: 'devnadeemashraf/portfolio' }
    : { kind: 'local' },

  ui: { brand: { name: 'nadeemashraf.cyou' } },

  singletons: {
    profile: singleton({
      label: 'Profile, résumés and booking',
      path: 'content/profile',
      schema: {
        name: fields.text({ label: 'Name' }),
        role: fields.text({ label: 'Role', description: 'Used in search results, share images and structured data.' }),
        lead: fields.text({ label: 'About paragraph', description: 'Shown at the top of the About page and used as the site description. Write {experience} for the live total (e.g. 5 years 2 months) or {years} for whole years in words (e.g. five).', multiline: true }),
        available: fields.checkbox({
          label: 'Open to roles',
          description: 'Shows the availability line in the recruiter summary and on build logs.',
          defaultValue: true,
        }),
        availableLabel: fields.text({ label: 'Availability line' }),
        email: fields.text({ label: 'Public email' }),
        city: fields.text({ label: 'City (shown in the almanac)' }),
        skyLat: fields.text({ label: 'City latitude (for the sky)', defaultValue: '26.8467' }),
        skyLng: fields.text({ label: 'City longitude (for the sky)', defaultValue: '80.9462' }),
        timeZone: fields.text({ label: 'City time zone (IANA, e.g. Asia/Kolkata)', defaultValue: 'Asia/Kolkata' }),
        careerStart: fields.date({
          label: 'Started working professionally',
          description: 'Experience is counted from this date and updates on its own. Use {experience} or {years} in any text on the Profile, Home page or Recruiter summary.',
        }),
        resumes: fields.array(
          fields.object({
            label: fields.text({ label: 'Label (e.g. Software engineering)' }),
            file: fields.pathReference({
              label: 'PDF',
              description: 'Put the PDF in public/resume first, then pick it here.',
              pattern: 'public/resume/*.pdf',
            }),
          }),
          {
            label: 'Résumés',
            description: 'One résumé: the button downloads it. Two or more: the button opens a menu to choose.',
            itemLabel: (p) => p.fields.label.value || 'Résumé',
          },
        ),
        bookingLinks: fields.array(
          fields.object({
            title: fields.text({ label: 'Title' }),
            minutes: fields.integer({ label: 'Minutes' }),
            summary: fields.text({ label: 'What it is', multiline: true }),
            idealFor: fields.text({ label: 'Ideal for', multiline: true }),
            url: fields.text({ label: 'Cal.com URL' }),
            primary: fields.checkbox({ label: 'Main booking button' }),
          }),
          { label: 'Booking links', itemLabel: (p) => `${p.fields.title.value} · ${p.fields.minutes.value}m` },
        ),
      },
    }),

    recruiter: singleton({
      label: 'Recruiter summary',
      path: 'content/recruiter',
      schema: {
        title: fields.text({ label: 'Sheet title' }),
        lookingFor: fields.array(fields.text({ label: 'Role' }), { label: 'Looking for', itemLabel: (p) => p.value }),
        experience: fields.text({ label: 'Experience', description: 'Write {experience} for the live total (e.g. 5 years 2 months) or {years} for whole years in words (e.g. five).' }),
        coreStack: fields.array(fields.text({ label: 'Tool' }), { label: 'Core stack', itemLabel: (p) => p.value }),
        noticePeriod: fields.text({ label: 'Notice period' }),
        workPreference: fields.text({ label: 'Work preference' }),
        relocationNote: fields.text({ label: 'Relocation' }),
        qualities: fields.array(
          fields.object({ title: fields.text({ label: 'Quality' }), text: fields.text({ label: 'Evidence', multiline: true }) }),
          { label: 'Top selling qualities (do not repeat the résumé)', itemLabel: (p) => p.fields.title.value },
        ),
        visaNote: fields.text({ label: 'Visa' }),
      },
    }),

    home: singleton({
      label: 'Home page text',
      path: 'content/home',
      schema: {
        heroLine: fields.text({ label: 'Hero line under the name', multiline: true }),
        intro: fields.text({ label: 'Intro paragraph', multiline: true }),
        glanceTitle: fields.text({ label: 'Recruiter summary title' }),
        ledgerTitle: fields.text({ label: 'Ledger title' }),
        ledgerLead: fields.text({ label: 'Ledger lead', multiline: true }),
        workTitle: fields.text({ label: 'Work section title' }),
        workLead: fields.text({ label: 'Work section lead', multiline: true }),
        rulesTitle: fields.text({ label: 'Principles title' }),
        rulesLead: fields.text({ label: 'Principles lead', multiline: true }),
        offClockTitle: fields.text({ label: 'Off the clock title' }),
        offClockLead: fields.text({ label: 'Off the clock lead', multiline: true }),
        contactHeadline: fields.text({ label: 'Closing headline (home)', multiline: true }),
        contactLead: fields.text({ label: 'Closing lead (home)', multiline: true }),
        closingHeadline: fields.text({ label: 'Closing headline (inner pages)', multiline: true }),
        closingLead: fields.text({ label: 'Closing lead (inner pages)', multiline: true }),
      },
    }),

    socials: singleton({
      label: 'Socials',
      path: 'content/socials',
      schema: {
        items: fields.array(
          fields.object({
            network: fields.select({
              label: 'Network',
              options: [
                { label: 'GitHub', value: 'github' },
                { label: 'LinkedIn', value: 'linkedin' },
                { label: 'X', value: 'x' },
                { label: 'LeetCode', value: 'leetcode' },
                { label: 'Bluesky', value: 'bluesky' },
                { label: 'Medium', value: 'medium' },
                { label: 'Instagram', value: 'instagram' },
                { label: 'YouTube', value: 'youtube' },
                { label: 'Email', value: 'email' },
                { label: 'Website', value: 'website' },
              ],
              defaultValue: 'github',
            }),
            value: fields.text({
              label: 'Username or email',
              description: 'Just the username (no @, no link); the full link is built for you. For Email, the address. A full https:// link also works.',
            }),
          }),
          {
            label: 'Links',
            description: 'Shown as icon buttons in the hero and the footer, in this order.',
            itemLabel: (p) => `${p.fields.network.value} · ${p.fields.value.value}`,
          },
        ),
      },
    }),

    about: singleton({
      label: 'About: principles, stack and interests',
      path: 'content/about',
      schema: {
        principles: fields.array(
          fields.object({
            title: fields.text({ label: 'Title' }),
            text: fields.text({ label: 'Text', multiline: true }),
          }),
          { label: 'Principles', itemLabel: (p) => p.fields.title.value },
        ),
        stackGroups: fields.array(
          fields.object({
            name: fields.text({ label: 'Group' }),
            tools: fields.array(fields.text({ label: 'Tool' }), { label: 'Tools', itemLabel: (p) => p.value }),
          }),
          { label: 'Stack groups', itemLabel: (p) => p.fields.name.value },
        ),
        interests: fields.array(
          fields.object({
            label: fields.text({ label: 'Interest' }),
            note: fields.text({ label: 'One line (optional)', multiline: true }),
          }),
          { label: 'Off the clock (interests)', itemLabel: (p) => p.fields.label.value },
        ),
      },
    }),

    ui: singleton({
      label: 'Interface text (buttons, labels, small headings)',
      path: 'content/ui',
      schema: {
        nav: fields.object({
          work: fields.text({ label: 'Work' }),
          projects: fields.text({ label: 'Projects' }),
          logs: fields.text({ label: 'Build logs' }),
          about: fields.text({ label: 'About' }),
          glance: fields.text({ label: 'Recruiter summary button' }),
          openMenu: fields.text({ label: 'Open menu (screen readers)' }),
        }, { label: 'Navigation' }),
        actions: fields.object({
          book: fields.text({ label: 'Main booking button' }),
          heroResume: fields.text({ label: 'Hero: résumé button' }),
          resume: fields.text({ label: 'Résumé button' }),
          fullSummary: fields.text({ label: 'Open full recruiter summary' }),
          copy: fields.text({ label: 'Copy' }),
          copied: fields.text({ label: 'Copied' }),
          live: fields.text({ label: 'Live link' }),
          code: fields.text({ label: 'Code link' }),
          rss: fields.text({ label: 'Subscribe via RSS' }),
          socials: fields.text({ label: 'Social links (screen readers)' }),
          backHome: fields.text({ label: 'Back home (404)' }),
        }, { label: 'Buttons and links' }),
        almanac: fields.object({
          yourSky: fields.text({ label: 'Your sky' }),
          dial: fields.text({ label: 'Time slider (screen readers and tooltip)' }),
          now: fields.text({ label: 'Back to now' }),
        }, { label: 'Almanac (hero)' }),
        glance: fields.object({
          lookingFor: fields.text({ label: 'Looking for' }),
          experience: fields.text({ label: 'Experience' }),
          notice: fields.text({ label: 'Notice period' }),
          work: fields.text({ label: 'How I work' }),
          relocation: fields.text({ label: 'Relocation' }),
          visa: fields.text({ label: 'Visa' }),
          stack: fields.text({ label: 'Core stack' }),
          whyMe: fields.text({ label: 'Qualities heading' }),
        }, { label: 'Recruiter summary labels' }),
        pages: fields.object({
          workTitle: fields.text({ label: 'Work page title' }),
          workLead: fields.text({ label: 'Work page intro', multiline: true }),
          rolesTitle: fields.text({ label: 'Work page: roles heading' }),
          toolingTitle: fields.text({ label: 'Work page: tooling heading' }),
          workToolingLink: fields.text({ label: 'Home: link to the tooling' }),
          projectsTitle: fields.text({ label: 'Projects page title' }),
          projectsLead: fields.text({ label: 'Projects page intro', multiline: true }),
          logsTitle: fields.text({ label: 'Build logs page title' }),
          logsLead: fields.text({ label: 'Build logs page intro', multiline: true }),
          aboutTitle: fields.text({ label: 'About page title' }),
          aboutLead: fields.text({ label: 'About page intro', multiline: true }),
          stackTitle: fields.text({ label: 'About page: stack heading' }),
          notFoundTitle: fields.text({ label: '404 title' }),
          notFoundLead: fields.text({ label: '404 text', multiline: true }),
        }, { label: 'Page titles and intros' }),
        reading: fields.object({
          onThisPage: fields.text({ label: 'Table of contents heading' }),
          builtWith: fields.text({ label: 'Label before the stack chips' }),
          writtenBy: fields.text({ label: 'Written by (followed by your name)' }),
          previous: fields.text({ label: 'Previous' }),
          next: fields.text({ label: 'Next' }),
          nextCaseStudy: fields.text({ label: 'Next case study' }),
          minRead: fields.text({ label: 'min read (after the number)' }),
          tldr: fields.text({ label: 'Short-version box heading (e.g. In short)' }),
          updated: fields.text({ label: 'Updated (before the date)' }),
        }, { label: 'Build logs and case studies' }),
        close: fields.object({
          otherWays: fields.text({ label: 'Other ways to meet' }),
          colophon: fields.text({ label: 'Footer line' }),
        }, { label: 'Page ending' }),
        rumi: fields.array(fields.text({ label: 'Line' }), {
          label: 'Rumi says',
          description: 'Shown when someone hovers or taps Rumi. The first line is his greeting, used the first time; after that he picks at random.',
          itemLabel: (p) => p.value,
        }),
      },
    }),
  },

  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'content/projects/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        oneLiner: fields.text({ label: 'One-liner', multiline: true }),
        role: fields.text({ label: 'Role' }),
        year: fields.text({ label: 'Year' }),
        timeline: fields.text({ label: 'Timeline' }),
        team: fields.text({ label: 'Team' }),
        status: fields.text({ label: 'Status (e.g. Pre-launch)' }),
        stack: fields.array(fields.text({ label: 'Tool' }), { label: 'Stack', itemLabel: (p) => p.value }),
        liveUrl: fields.text({ label: 'Live URL (optional)' }),
        codeUrl: fields.text({ label: 'Code URL (optional)' }),
        cover: fields.image({ label: 'Cover (optional)', directory: 'public/screens', publicPath: '/screens/' }),
        privateNote: fields.text({
          label: 'Nothing public to show? Say why (optional)',
          description: 'With no cover, the project gets the dotted building card, and this is its caption. Empty: "Not public yet".',
        }),
        coverArt: fields.select({
          label: 'Cover art (used when there is no screenshot)',
          options: [
            { label: 'Blueprint (architecture flow)', value: 'blueprint' },
            { label: 'Storefront wireframe', value: 'storefront' },
          ],
          defaultValue: 'blueprint',
        }),
        coverNodes: fields.array(fields.text({ label: 'Node' }), {
          label: 'Blueprint cover nodes (used when there is no screenshot)',
          itemLabel: (p) => p.value,
        }),
        coverStats: fields.array(
          fields.object({ value: fields.text({ label: 'Value' }), label: fields.text({ label: 'Label' }) }),
          { label: 'Blueprint cover stats', itemLabel: (p) => p.fields.value.value },
        ),
        featured: fields.checkbox({ label: 'Featured on Home', defaultValue: true }),
        order: fields.integer({ label: 'Order', defaultValue: 1 }),
        body: fields.mdx({ label: 'Case study', components }),
      },
    }),

    tools: collection({
      label: 'Open source',
      slugField: 'title',
      path: 'content/tools/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Name' } }),
        tagline: fields.text({ label: 'Tagline', multiline: true }),
        kind: fields.text({ label: 'Kind (e.g. Python package)' }),
        origin: fields.select({
          label: 'Where I built it',
          options: [
            { label: 'At work (tooling)', value: 'work' },
            { label: 'Side project', value: 'side' },
          ],
          defaultValue: 'side',
        }),
        status: fields.text({ label: 'Status' }),
        year: fields.text({ label: 'Year (optional, shown in the ledger)' }),
        stack: fields.array(fields.text({ label: 'Tool' }), { label: 'Stack', itemLabel: (p) => p.value }),
        repoUrl: fields.text({ label: 'Repo URL' }),
        siteUrl: fields.text({ label: 'Package / site URL (optional)' }),
        cardNote: fields.text({
          label: 'Card caption (optional)',
          description: 'Shown under the drawn house in the project list. Say why there is no screenshot. Empty: no card.',
        }),
        order: fields.integer({ label: 'Order', defaultValue: 1 }),
        body: fields.mdx({ label: 'Page', components }),
      },
    }),

    logs: collection({
      label: 'Build logs',
      slugField: 'title',
      path: 'content/logs/*',
      format: { contentField: 'body' },
      // New entries start from the skeleton in docs/blog (status: draft, every chapter stubbed).
      template: 'docs/blog/template',
      entryLayout: 'content',
      columns: ['status', 'date'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', description: 'A claim or a result, not a topic. "Zero oversells under 50 parallel buyers" beats "Inventory locking".' },
        }),
        status: fields.select({
          label: 'Status',
          description: 'Only Published appears on the live site. Drafts and In review show in local dev with a flag.',
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'In review', value: 'review' },
            { label: 'Published', value: 'published' },
          ],
          defaultValue: 'published',
        }),
        date: fields.date({ label: 'Date' }),
        updated: fields.date({ label: 'Last updated (optional)', description: 'Set when you rewrite a published post.' }),
        summary: fields.text({ label: 'Summary', description: 'One sentence. Used for search results, the card and the share image.', multiline: true }),
        tldr: fields.array(fields.text({ label: 'Line', multiline: true }), {
          label: 'In short (2 to 4 lines)',
          description: 'Shown above the story: what I built, the hardest problem, the number that proves it.',
          itemLabel: (p) => p.value,
        }),
        stack: fields.array(fields.text({ label: 'Tool' }), {
          label: 'Stack and tools',
          description: 'Shown as chips under the title. Put the ones that matter most first.',
          itemLabel: (p) => p.value,
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Tags', itemLabel: (p) => p.value }),
        series: fields.text({ label: 'Series (optional)', description: 'Posts about the same project share this, e.g. slayply.' }),
        repoUrl: fields.text({ label: 'Repo URL (optional)' }),
        cover: fields.image({ label: 'Cover (optional)', directory: 'public/screens', publicPath: '/screens/' }),
        body: fields.mdx({ label: 'Story', components }),
      },
    }),

    experience: collection({
      label: 'Experience',
      slugField: 'role',
      path: 'content/experience/*',
      format: 'yaml',
      schema: {
        role: fields.slug({ name: { label: 'Role' } }),
        company: fields.text({ label: 'Company' }),
        start: fields.text({ label: 'Start (e.g. Sep 2024)' }),
        end: fields.text({ label: 'End (e.g. Now)' }),
        impact: fields.text({ label: 'What I did, how, and what it changed', description: 'A blank line starts a new paragraph. Home shows the first one only.', multiline: true }),
        order: fields.integer({ label: 'Order (1 = newest)', defaultValue: 1 }),
      },
    }),
  },
});
