"use client";

import { createContext } from "react";

/**
 * True inside the hero showcase.
 *
 * A hero scene plays its beats once and then holds the last frame. The
 * showcase itself decides when the scene ends, so a demo must never restart
 * its own loop while it is still on screen: that restart is what made the
 * finished scene flash again just before the next one came in.
 *
 * Demos outside the showcase loop as before (the default).
 */
export const HoldLastBeat = createContext(false);
