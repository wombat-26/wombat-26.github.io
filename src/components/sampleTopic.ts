// A sample topic and the unedited output of MadCap Converter 1.2.0 for it.
export const flare = "<h1>Create an activity</h1>\n<p>Welcome to\n  <MadCap:variable name=\"General.ProductName\" />.</p>\n<ol>\n  <li><p>Click <b>Create</b>.</p></li>\n  <li><p>Pick a type:</p>\n    <p><img src=\"../Images/Screen.png\" /></p></li>\n</ol>\n<div class=\"warning\">\n  <p><span class=\"warningInDiv\">Data loss</span></p>\n  <p>Deleting cannot be reverted.</p>\n</div>\n<p>See\n  <MadCap:xref href=\"Other.htm\">old title</MadCap:xref>.</p>";

export const asciidoc = "= Create an activity\n:icons: font\ninclude::../_variables.adoc[]\n\nWelcome to {general-productname}.\n\n. Click *Create*.\n. Pick a type:\n+\nimage::../Images/Screen.png[Screen]\n\n.Data loss\nWARNING: Deleting cannot be reverted.\n\nSee xref:Other.adoc[Other Topic].";

export const writerside = "# Create an activity\n\nWelcome to %ProductName%.\n\n1. Click **Create**.\n2. Pick a type:\n\n    ![Screen](Screen.png)\n\n> **Data loss**\n>\n> Deleting cannot be reverted.\n{style=\"warning\"}\n\nSee [Other Topic](other-topic.md).";
