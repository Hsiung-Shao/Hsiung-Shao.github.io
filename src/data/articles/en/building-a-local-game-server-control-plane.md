## Starting a server with one click is the easiest part

A game server starts with a single command, so at first I thought a management panel was just a matter of adding a few buttons. Once I actually built it, I found that the hard part was the pile of questions behind it: whether the process is still alive, who is allowed to send it commands, how far an install has gotten, and what to do with servers that are still running when the panel is closed.

If you also want to build your own management interface for game servers, these are the things worth thinking through from the start.

## Don't let the UI guess the state

I split the system into two parts. A local agent manages processes and files and stores data, and the React frontend only operates on well-defined things through HTTP and WebSocket. That way every state shown on screen is something the agent told it. It never guesses on its own whether a server is still running, and the frontend can't reach the dangerous capabilities of the operating system.

## Installing takes a long time, so treat it as a job

Minecraft or SteamCMD installs and updates don't finish in a few seconds. If the HTTP request just waits, the progress is gone as soon as the user reloads the page, and retrying after a failure is hard. So what I do now is treat every install as a Job with its own ID, stage, progress and error message, and the frontend subscribes to its updates. You can close the page, come back, and still see how far it has gotten.

## On Windows, stopping a process isn't that simple

If you send a normal termination signal, the game process won't necessarily exit. So the process manager has to remember the PID and listen for the exit event, and when it really won't close, it also has to use Windows process tree termination to clean up the whole chain of child processes. I ended up treating this as part of the design, not something to patch in after a problem showed up.

## Where it is now

The first phase already has login, creating, editing and deleting servers, starting and stopping them, and a live console. Next I'm working on the interface for automated installs, updates and background jobs. I'll come back and add to this post once those are a bit more stable.
