import React from 'react'
import Link from 'next/link'
import { AppHeader } from '@/components/AppHeader'

export const metadata = {
  title: 'User Manual · e-Library Syllabi Management System for BGFC',
  description:
    'How to create, edit, export, and save BGFC course syllabi with the e-Library system.',
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-6 space-y-3">
      <h2 className="border-b border-border pb-2 text-xl font-semibold">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
        {children}
      </div>
    </section>
  )
}

export default function ManualPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader
        variant="compact"
        subtitle="Step-by-step guide for faculty and program heads"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            On this page
          </p>
          <nav className="flex flex-col gap-1.5 text-sm">
            {[
              ['overview', 'Overview'],
              ['start', 'Getting started'],
              ['editor', 'Using the editor'],
              ['toolbar', 'Toolbar actions'],
              ['print', 'Print & PDF'],
              ['docx', 'Word (DOCX) export'],
              ['templates', 'Saving templates'],
              ['tips', 'Tips & troubleshooting'],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="space-y-10 pb-16">
          <Section id="overview" title="1. Overview">
            <p>
              The <strong>e-Library Syllabi Management System for BGFC</strong>{' '}
              helps you build a course syllabus in the current Bucas Grande
              Foundation College format (F-ASA-013), then export it for printing
              or Microsoft Word.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Pick a faculty template (or start blank)</li>
              <li>Edit on the left; live preview updates on the right</li>
              <li>Export PDF / print, or download a DOCX file</li>
              <li>Optionally save your work as a reusable template</li>
            </ul>
          </Section>

          <Section id="start" title="2. Getting started">
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Open the{' '}
                <Link href="/" className="font-medium text-primary underline">
                  Templates
                </Link>{' '}
                page.
              </li>
              <li>
                Filter by faculty if needed (IT, Education, Criminology,
                Business).
              </li>
              <li>
                Click <strong>Use template</strong> on a built-in or saved
                template, or <strong>Start blank syllabus</strong>.
              </li>
              <li>
                You are taken to the editor with that content loaded as your
                starting point.
              </li>
            </ol>
            <p className="rounded-md border border-border/70 bg-muted/40 p-3">
              Your edits are saved automatically in this browser (local storage).
              Clearing site data or using another device will not keep that
              draft.
            </p>
          </Section>

          <Section id="editor" title="3. Using the editor">
            <p>
              The editor is split into two panes: <strong>form</strong> (left)
              and <strong>preview</strong> (right). Expand accordion sections to
              edit:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Course Information</strong> — code, title, program,
                instructor, credits, contact, term, hours, description
              </li>
              <li>
                <strong>Institution &amp; program</strong> — vision, mission,
                goals, and general objectives
              </li>
              <li>
                <strong>Learning Outcomes</strong> — PILOs, CLOs, and the
                PILO–CLO matrix
              </li>
              <li>
                <strong>Teaching &amp; Learning Plan</strong> — weekly/topic
                rows (LILOs, topics, TLAs, assessment, resources, allocation)
              </li>
              <li>
                <strong>References, grading, policies, signatures</strong> —
                lists, grade weights, and Prepared / Reviewed / Approved names
              </li>
            </ul>
            <p>
              Use <strong>Add</strong> / remove controls on list fields to grow
              or shrink rows. The preview mirrors the printed F-ASA-013 layout,
              including the form control header and proprietary footer.
            </p>
          </Section>

          <Section id="toolbar" title="4. Toolbar actions">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Copy</strong> — copies a plain-text version of the
                syllabus to the clipboard.
              </li>
              <li>
                <strong>Export PDF</strong> — opens the print dialog so you can
                Save as PDF or print on paper.
              </li>
              <li>
                <strong>Export DOCX</strong> — downloads a Word document with
                the repeating F-ASA-013 header and dynamic page numbers.
              </li>
              <li>
                <strong>Save Template</strong> — stores a named copy on the
                Templates homepage for reuse.
              </li>
              <li>
                <strong>Restore Template</strong> — discards your edits and puts
                back the template (or blank) you opened. Does{' '}
                <em>not</em> wipe the baseline; it restores it.
              </li>
              <li>
                <strong>Clear Form</strong> — empties every field after
                confirmation. Use Restore Template afterward if you want the
                original content back.
              </li>
            </ul>
          </Section>

          <Section id="print" title="5. Print &amp; PDF">
            <ol className="list-decimal space-y-2 pl-5">
              <li>Click <strong>Export PDF</strong> (or Print in the preview modal if shown).</li>
              <li>
                In the browser print dialog, choose{' '}
                <strong>Save as PDF</strong> or your printer.
              </li>
              <li>
                Prefer <strong>Landscape</strong> and background graphics on, so
                borders and the header print correctly.
              </li>
            </ol>
            <p>
              Print uses the college form header on every page. The Pages field
              shows <code className="rounded bg-muted px-1">_ of 9</code> as a
              fill-in style placeholder (Word export uses real page numbers
              instead).
            </p>
          </Section>

          <Section id="docx" title="6. Word (DOCX) export">
            <p>
              Click <strong>Export DOCX</strong> to download a{' '}
              <code className="rounded bg-muted px-1">.docx</code> file. Open it
              in Microsoft Word or LibreOffice.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Landscape page size matched to the college form</li>
              <li>Repeating F-ASA-013 header with school logo</li>
              <li>
                Pages field uses Word’s automatic{' '}
                <strong>current of total</strong> page numbers
              </li>
              <li>Proprietary notice in the footer on each page</li>
            </ul>
          </Section>

          <Section id="templates" title="7. Saving templates">
            <ol className="list-decimal space-y-2 pl-5">
              <li>Finish editing your syllabus in the editor.</li>
              <li>
                Click <strong>Save Template</strong>, enter a name, faculty, and
                short description.
              </li>
              <li>
                The template appears under <strong>Saved templates</strong> on
                the homepage. Anyone using this same browser can open it again
                with <strong>Use template</strong>.
              </li>
              <li>
                Delete a saved template from the card’s trash control when it is
                no longer needed.
              </li>
            </ol>
            <p className="rounded-md border border-border/70 bg-muted/40 p-3">
              Saved templates stay in this browser’s local storage. They are not
              uploaded to a shared server unless your IT deployment adds that
              later.
            </p>
          </Section>

          <Section id="tips" title="8. Tips &amp; troubleshooting">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Preview looks fine but print cuts off</strong> — set
                margins to default, landscape, and enable background graphics.
              </li>
              <li>
                <strong>Wrong starting content</strong> — return to Templates and
                open the correct faculty card, or use Restore Template.
              </li>
              <li>
                <strong>Accidentally cleared the form</strong> — click Restore
                Template immediately to bring the opened template back.
              </li>
              <li>
                <strong>Need the official form look</strong> — prefer Export DOCX
                for Word editing, or Export PDF for a fixed printout.
              </li>
              <li>
                <strong>Program Head / College Dean names</strong> — PF 101 ships
                with sample approvers; other faculty templates leave those names
                blank for you to fill in.
              </li>
            </ul>
            <p>
              More technical setup notes for developers live in the project{' '}
              <code className="rounded bg-muted px-1">README.md</code>.
            </p>
          </Section>
        </article>
      </div>
    </div>
  )
}
