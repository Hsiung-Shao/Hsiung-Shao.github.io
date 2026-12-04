## Packing a bunch of tools into one app

I wanted a desktop tool that puts a Kanban board, Git diff, a file tree, a terminal, and starting and stopping local services on the same screen. The layout itself isn't hard. The trouble is that all of these tools read and write things on the computer, and each one has a different lifecycle. If every React component calls the Electron APIs on its own, it doesn't take long before the message formats are scattered everywhere, and changing one thing means searching for ages.

If you're also building this kind of "I want to fit everything in" Electron tool, the two things below are what I think are most worth doing first.

## Define the IPC first, then draw the UI

My approach is to put the IPC channel definitions between the main process and the renderer in a shared place and treat them as a contract between the two sides. The database, PTY, Git and process control are all managed by the main process, and the frontend only gets prepared data and the commands it is allowed to issue. When I add a new feature, I first decide what the request looks like, what it returns and which events it emits, and only then think about how to lay out the screen.

## The terminal shouldn't die with the UI

A terminal can't be handled like ordinary React state. A component remounting doesn't mean the PTY should be killed, and closing the window may only mean minimizing to the system tray. So I manage the terminal registry and session restore separately from the tabs on screen. Otherwise, switching views interrupts whatever is running in the background. This one is pretty easy to run into.

## Where it is now

Most of the v2 rewrite is done. Right now I'm mainly working on the project-centered workspace and refactoring the terminal. The next step is to have the individual views need to know less and less about Electron details.
