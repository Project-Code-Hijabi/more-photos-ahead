import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BackgroundMusic } from "@/components/experience/BackgroundMusic";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Optional background music", () => {
  it("does not play until the visitor chooses music", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const { container } = render(<BackgroundMusic src="/keepsake.mp3" />);
    expect(play).not.toHaveBeenCalled();
    expect(container.querySelector("audio")?.autoplay).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Play gentle music" }));
    expect(play).toHaveBeenCalledOnce();
    expect(container.querySelector("audio")?.volume).toBe(0.2);
  });

  it("pauses music when a memory video starts", () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<BackgroundMusic src="/keepsake.mp3" />);
    const video = document.createElement("video");
    document.body.append(video);
    fireEvent.play(video);
    expect(pause).toHaveBeenCalledOnce();
    video.remove();
  });
});