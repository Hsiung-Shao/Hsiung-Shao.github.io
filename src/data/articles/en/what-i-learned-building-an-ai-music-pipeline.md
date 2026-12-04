## Generating the song is only one step

When you start making AI music, it's easy to think the model is everything. Once I actually did it, I learned that a complete song goes through planning, lyrics, audio generation, analysis, cover art, and finally video export. What took the most time was managing versions, managing assets, and keeping track of which stage each song was at.

If you also want to try making complete songs with AI, these are the points I think you should pay attention to earliest.

## Don't pile everything in one place

At first I dumped all output into the same folder, and after only a few experiments I couldn't tell which settings had produced which result. Later I separated the engine, the tools and the working directory of each song. Large model weights and runtime environments don't live with the songs. Each song keeps only its own plan, lyrics, audio, analysis results and release assets. The control flow ties these together, but it doesn't hardcode any particular model into the song data, so switching models later doesn't mean starting over.

## Pausing doesn't mean throwing things away

Early on, this project actually stopped for a while, because the model environment, generation quality and post-production all took too much effort. But I didn't delete the experiment folders back then. The structure of the outputs, the quality records and the known limitations were all kept. Later, when I switched models and video tools, I didn't have to reorganize all the assets again.

## Later it turned into actually releasing songs

In August 2026 I picked this workflow back up and started properly making songs under the name Kumori Music. The current flow is that after the lyrics and songs are generated, I pick the track myself, confirm the structure and check the quality, then make the visuals with a consistent character and brand setup, and finally export the full video and Shorts with Remotion and FFmpeg.

The goal changed too. Before, I kept expanding the console. Now I want a workflow that can reliably take a song from start to release.
