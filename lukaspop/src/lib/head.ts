/** Runs in <head>, before the first paint, so the page does not flash in the default colors. Adds the tab icon too. */
export const themeScript = `(function(d,c){var t=/(?:^|; )theme=light/.test(c),a=c.match(/(?:^|; )accent=([a-z]+)/);if(t)d.theme="light";if(a)d.accent=a[1];var l=document.createElement("link");l.rel="icon";l.href="/icons/"+(a?a[1]:"red")+".png";document.head.append(l)})(document.documentElement.dataset,document.cookie)`;

/** Name shared by a project picture in a list and on the project page, see MorphLink. */
export const MORPH_TARGET = "project-media";
