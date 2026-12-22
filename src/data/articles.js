export const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const CATEGORIES = ['All', 'Tutorials', 'Reviews', 'Guides', 'Development'];

export const sampleArticles = [
  {
    title: 'Phone as Gamepad',
    slug: 'phone-as-gamepad',
    category: 'Tutorials',
    readTime: '5 min read',
    publishedAt: 'Dec 13, 2026',
    author: 'K. V. Diwakar Reddy',
    featured: true,
    tags: ['Android', 'Bluetooth', 'Android TV', 'Google TV', 'JioGames'],
    description:
      'Turn your Android phone into a full-featured Bluetooth gamepad controller for Android TV, Google TV, and cloud gaming with our official Gamepad for Android TV app.',
    image: '/images/phone-gamepad.jpg',
    appCta: {
      badge: 'Official AIO TECH App',
      title: 'Gamepad for Android TV',
      subtitle: '500K+ downloads · Free with ads & optional in-app purchases · Rated Everyone',
      buttonLabel: 'Get it on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.gamepad.gamepadapp',
    },
    content: `
      <p>Missing a physical controller shouldn't stop you from playing games on your Android TV or Google TV. With our official <strong>Gamepad for Android TV</strong> app, you can turn your Android phone into a full-featured Bluetooth game controller — complete with dual analog joysticks, shoulder triggers, customizable layouts, and cloud gaming support.</p>

      <blockquote>Prefer watching step by step? Check out the walkthrough video on YouTube: <a href="https://youtu.be/4RQ7HeC_Ayw" target="_blank" rel="noopener noreferrer">Watch the Video Tutorial</a>.</blockquote>

      <h2>Key Features</h2>
      <ul>
        <li><strong>D-Pad with Slide Detection:</strong> Smoothly navigate menus and games by sliding your thumb.</li>
        <li><strong>Xbox &amp; PlayStation-Style Face Buttons:</strong> Responsive A, B, X, and Y controls.</li>
        <li><strong>Shoulder Buttons &amp; Triggers:</strong> Full L1, L2, R1, R2 (LB, LT, RB, RT) support.</li>
        <li><strong>Dual Analog Joysticks:</strong> Plus dedicated Select, Start, and Back buttons.</li>
        <li><strong>Haptic Feedback:</strong> Tactile vibration response on every button press.</li>
        <li><strong>Customizable Mapping &amp; Layout:</strong> Assign any keycode, and reposition or resize any button to fit your hands.</li>
        <li><strong>Auto-Connect &amp; Minimize:</strong> Pair once and jump right into playing.</li>
        <li><strong>Cloud Gaming Ready:</strong> Works seamlessly with platforms like <strong>JioGames</strong>, as well as the Android TV home screen and apps.</li>
        <li><strong>Single App, Both Roles:</strong> Works as the controller on your phone and the receiver on your TV.</li>
      </ul>

      <h2>How to Set Up Gamepad for Android TV</h2>
      <ol>
        <li>Install <a href="https://play.google.com/store/apps/details?id=com.gamepad.gamepadapp" target="_blank" rel="noopener noreferrer"><strong>Gamepad for Android TV</strong></a> on your phone from Google Play.</li>
        <li>Install the same app on your Android TV if you plan to use <strong>Android TV games mode</strong> (no TV app install is required for cloud gaming mode).</li>
        <li>Pair your phone and TV together in Bluetooth settings.</li>
        <li><strong>On your TV:</strong> Open the app, select <strong>&ldquo;I'm a TV&rdquo;</strong>, and enable it as the keyboard input (only needed for Android TV games mode).</li>
        <li><strong>On your phone:</strong> Open the app, select <strong>&ldquo;I'm a Phone&rdquo;</strong>, choose your mode, scan, and connect.</li>
        <li>Launch your game and start playing!</li>
      </ol>

      <h2>What&apos;s New</h2>
      <p>The latest update (December 13, 2026) brings easier TV connections with step-by-step setup guides, improved support for newer Google TV devices, a refreshed TV app interface, and general stability fixes. The app only requires <strong>Bluetooth</strong> permission to connect your phone and TV wirelessly.</p>

      <h2>Need Help or Older APKs?</h2>
      <p>If you run into pairing trouble with a specific TV model, reach out to our support email at <a href="mailto:dev.aiotech@gmail.com">dev.aiotech@gmail.com</a> or message us on Instagram at <strong>@aio_tech_kd</strong>.</p>
      <p>Looking for legacy alternatives? You can also explore our earlier <a href="https://drive.google.com/file/d/1HebNnuW1NIzRx7Q3eNTkeyhvOFaS4m9l/view?usp=drive_link" target="_blank" rel="noopener noreferrer">Bluetooth Gamepad APK</a> or <a href="https://drive.google.com/file/d/1O8eqLPepUH86jDNc4IR-uUceoGqW--WE/view?usp=sharing" target="_blank" rel="noopener noreferrer">BT Controller APK</a>.</p>
    `,
  },
  {
    title: 'OnePlus Nord Review after 2 Years',
    slug: 'oneplus-nord-review-after-2-years',
    category: 'Reviews',
    readTime: '7 min read',
    publishedAt: 'Apr 28, 2025',
    author: 'K. V. Diwakar Reddy',
    featured: true,
    tags: ['OnePlus', 'OxygenOS', 'Long-Term Review'],
    description:
      'An honest two-year look at the OnePlus Nord running OxygenOS 12 F.14 — battery health, cameras, thermals, and daily fluidity.',
    image: '/images/oneplus-review.jpg',
    content: `
      <p>Specs on launch day rarely tell the whole story. After living with the OnePlus Nord as a daily driver for two full years — and running it through the <strong>OxygenOS 12 F.14</strong> update — here is how the hardware and software have actually aged.</p>

      <h2>Design & Build Durability</h2>
      <p>The compact footprint and glass-sandwich ergonomics remain one of the Nord's strongest assets. Even after 24 months in and out of pockets, the frame holds up well, and the alert slider continues to be one of the most practical hardware touches on any mid-range Android phone.</p>

      <h2>OxygenOS 12 F.14 Update Experience</h2>
      <ul>
        <li><strong>UI Fluidity:</strong> Everyday navigation and 90Hz scrolling stay remarkably smooth, though heavier multitasking reloads apps more often than it did on OxygenOS 11.</li>
        <li><strong>Stability:</strong> The F.14 patch cleaned up several earlier notification delays and minor animation stutters.</li>
        <li><strong>Battery Drain:</strong> Expect roughly 4.5 to 5.5 hours of screen-on time on mixed 4G/Wi-Fi usage after two years of charge cycles.</li>
      </ul>

      <h2>Camera Performance Over Time</h2>
      <p>Daylight shots from the primary sensor stay sharp with pleasing dynamic range. Low-light photography has fallen behind newer mid-rangers, so relying on Nightscape with steady hands makes a noticeable difference.</p>

      <h2>Final Verdict</h2>
      <p>If you already own the OnePlus Nord, it still handles everyday calls, streaming, and social apps without fuss. Consider upgrading only if all-day battery endurance or significantly better low-light cameras are top priorities.</p>
    `,
  },
  {
    title: 'Best Budget Laptops for Students in 2025',
    slug: 'best-budget-laptops-for-students-in-2025',
    category: 'Guides',
    readTime: '6 min read',
    publishedAt: 'Apr 10, 2025',
    author: 'Fahad Sait',
    featured: true,
    tags: ['Laptops', 'Buying Guide', 'Students'],
    description:
      'A curated breakdown of reliable, affordable laptops suited for lectures, coding assignments, multitasking, and long battery days.',
    image: '/images/budget-laptops.jpg',
    content: `
      <p>Choosing a student laptop is really about balancing four things: dependable battery life, a comfortable keyboard, at least 16GB of memory for modern browser workloads, and a display that won't strain your eyes during late-night assignments.</p>

      <h2>Minimum Specs to Look For</h2>
      <ul>
        <li><strong>Processor:</strong> Intel Core i5 (13th Gen or newer) or AMD Ryzen 5 (7000 series or newer).</li>
        <li><strong>Memory:</strong> 16GB RAM strongly recommended for longevity across 3–4 years of coursework.</li>
        <li><strong>Storage:</strong> 512GB NVMe SSD — avoid 256GB unless you live entirely in cloud drives.</li>
        <li><strong>Display:</strong> 1080p IPS anti-glare panel with at least 300 nits brightness.</li>
      </ul>

      <h2>Smart Picks by Student Workflow</h2>
      <h3>1. Everyday Study & Docs</h3>
      <p>Lightweight 14-inch ultrabooks with Ryzen 5 processors deliver the best battery-per-rupee ratio, easily carrying through a full day of lectures without hunting for a wall outlet.</p>

      <h3>2. Coding & Computer Science</h3>
      <p>Prioritize 16GB of upgradeable RAM, a tactile keyboard with solid travel, and clean Linux compatibility if you plan to run dual-boot setups or local Docker containers.</p>

      <h3>3. Light Design & Video Editing</h3>
      <p>Look for color-accurate 100% sRGB displays and entry-level dedicated graphics or strong integrated GPUs (like Radeon 780M) so timelines scrub smoothly.</p>

      <blockquote>Tip: Always check student store discounts and festival bank offers before ordering — they routinely knock 10–15% off mainstream configurations.</blockquote>
    `,
  },
  {
    title: 'How to Install Custom ROMs on Android Devices',
    slug: 'how-to-install-custom-roms-on-android-devices',
    category: 'Tutorials',
    readTime: '9 min read',
    publishedAt: 'Mar 22, 2025',
    author: 'S. KOUSHIK',
    featured: false,
    tags: ['Android', 'Custom ROM', 'ADB', 'Fastboot'],
    description:
      'A careful, beginner-friendly checklist for unlocking your bootloader, backing up partitions, and flashing custom Android ROMs safely.',
    image: '/images/android-custom-rom.jpg',
    content: `
      <p>Custom ROMs breathe fresh life into older Android phones — bringing cleaner software, longer security updates, and fine-grained privacy controls. Before flashing anything, take ten minutes to prepare properly so the process stays smooth and reversible.</p>

      <h2>Before You Begin</h2>
      <ul>
        <li>Back up all photos, contacts, messages, and authenticator apps — unlocking the bootloader wipes user data.</li>
        <li>Charge the phone to at least <strong>70%</strong> and use a reliable data cable.</li>
        <li>Install the latest Android SDK Platform Tools (<code>adb</code> and <code>fastboot</code>) on your computer.</li>
        <li>Download the exact ROM build matching your device's codename from an official maintainer page.</li>
      </ul>

      <h2>Step-by-Step Overview</h2>
      <ol>
        <li>Enable <strong>Developer Options</strong>, then turn on both <strong>USB Debugging</strong> and <strong>OEM Unlocking</strong>.</li>
        <li>Boot into bootloader mode using <code>adb reboot bootloader</code>.</li>
        <li>Verify your device is detected via <code>fastboot devices</code>, then unlock the bootloader according to your manufacturer's procedure.</li>
        <li>Flash the custom recovery image recommended by your ROM maintainer.</li>
        <li>From recovery, perform a factory reset/data wipe, then sideload the ROM archive with <code>adb sideload rom-file.zip</code>.</li>
        <li>Optional: Sideload your preferred Google Apps package immediately before first boot if the ROM is vanilla.</li>
      </ol>

      <blockquote>Always keep your phone's official stock fastboot package handy on disk so you can restore factory firmware in minutes if anything ever goes sideways.</blockquote>
    `,
  },
  {
    title: '10 VS Code Extensions That Will Boost Your Coding Productivity',
    slug: '10-vs-code-extensions-that-will-boost-your-coding-productivity',
    category: 'Development',
    readTime: '6 min read',
    publishedAt: 'Mar 04, 2025',
    author: 'Nikhil Dalabanjan',
    featured: false,
    tags: ['VS Code', 'Tooling', 'Productivity'],
    description:
      'A trimmed-down set of high-impact VS Code extensions that speed up code navigation, formatting, API testing, and Git history.',
    image: '/images/vscode-extensions.jpg',
    content: `
      <p>It's easy to overload VS Code with dozens of extensions that quietly slow down startup. Instead, focus on a lean set of utilities that genuinely shave friction off every commit.</p>

      <h2>The Essential 10</h2>
      <ol>
        <li><strong>Prettier:</strong> Zero-debate formatting on save across JS, TS, CSS, JSON, and Markdown.</li>
        <li><strong>ESLint:</strong> Surfaces bugs and style violations inline before you even switch to the terminal.</li>
        <li><strong>GitLens:</strong> Inline blame annotations, commit comparisons, and rich file history views.</li>
        <li><strong>Error Lens:</strong> Displays compiler and linter diagnostics right at the end of the offending line.</li>
        <li><strong>Thunder Client:</strong> Fast, lightweight REST client inside VS Code so you don't need to leave your editor.</li>
        <li><strong>Path Intellisense:</strong> Autocompletes relative file paths inside imports and asset links.</li>
        <li><strong>Auto Rename Tag:</strong> Keeps matching HTML and JSX opening/closing tags in sync automatically.</li>
        <li><strong>Tailwind / CSS Peek:</strong> Jump straight to class definitions without manual workspace searches.</li>
        <li><strong>Todo Tree:</strong> Aggregates every <code>TODO</code> and <code>FIXME</code> note in a searchable sidebar panel.</li>
        <li><strong>Peacock:</strong> Subtly tints each workspace window so you never run a command in the wrong repo.</li>
      </ol>

      <p>Tip: Periodically run <code>Developer: Show Running Extensions</code> from the Command Palette to inspect activation times and prune anything you no longer use.</p>
    `,
  },
  {
    title: "What's New in React 19 – A Quick Overview",
    slug: 'whats-new-in-react-19-a-quick-overview',
    category: 'Development',
    readTime: '5 min read',
    publishedAt: 'Feb 18, 2025',
    author: 'Mohammed Kaif',
    featured: false,
    tags: ['React 19', 'Frontend', 'JavaScript'],
    description:
      'A clear tour of React 19’s standout upgrades — Actions, useOptimistic, ref-as-prop, document metadata, and smoother form workflows.',
    image: '/images/react-19-overview.jpg',
    content: `
      <p>React 19 removes a surprising amount of everyday boilerplate around async mutations, form states, refs, and head metadata — letting teams write clearer component code out of the box.</p>

      <h2>1. Actions & useActionState</h2>
      <p>Instead of manually juggling <code>isLoading</code>, <code>error</code>, and try/catch flags for every form submission, async functions passed directly into transitions and form actions track pending state, errors, and optimistic UI updates automatically.</p>

      <h2>2. Optimistic Updates with useOptimistic</h2>
      <p>Show instant UI feedback — like appending a comment or toggling a bookmark — while the real network request resolves in the background. If the request fails, React cleanly rolls the state back.</p>

      <h2>3. ref as a Regular Prop</h2>
      <p>Function components can now accept <code>ref</code> directly like any other prop, eliminating most day-to-day need for wrapping components inside <code>forwardRef</code>.</p>

      <h2>4. Native Document Metadata</h2>
      <p>Rendering <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, and <code>&lt;link&gt;</code> tags inside React components now hoists them cleanly into the document head without needing extra third-party wrapper libraries.</p>

      <h2>5. Improved Hydration Diagnostics</h2>
      <p>When server- and client-rendered HTML disagree, React 19 now prints concise unified diffs instead of walls of generic mismatch warnings — saving significant debugging time on modern SSR apps.</p>
    `,
  },
];

export const getArticleBySlug = (slug) =>
  sampleArticles.find(
    (article) =>
      article.slug === slug ||
      slugify(article.title) === decodeURIComponent(slug || '').toLowerCase()
  );
