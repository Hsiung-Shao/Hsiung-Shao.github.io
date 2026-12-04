## What I originally wanted to build

This experiment was about reading a Path of Building share code directly in the browser, unpacking the XML inside, and turning the character's items, skills and configuration into a nicer-looking interface.

If you have a similar idea, below is what I found halfway through.

## Decompressing is quick, the trouble comes after

Decoding the share code and reading the XML was actually done very quickly. What really took time came after: format differences between versions, how to map the game data, how to display modifiers, and multiple languages. If upstream changes the format even a little, the frontend display can go wrong along with it. If you don't state up front how far support goes, the amount of things to maintain keeps growing.

## So I decided to shelve it

I currently have no plans to continue this project, so the site marks it as archived, not in development. I'm keeping this post to record the scope of data parsing I ran into at the time, the problems with upstream compatibility, and why I stopped. It doesn't mean there is a plan to continue later.
