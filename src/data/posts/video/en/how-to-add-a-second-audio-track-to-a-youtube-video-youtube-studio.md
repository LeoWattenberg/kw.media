---
id: 990011
slug: "how-to-add-a-second-audio-track-to-a-youtube-video-youtube-studio"
path: "/youtube-tips-en/how-to-add-a-second-audio-track-to-a-youtube-video-youtube-studio/"
title: "How to Add a Second Audio Track to a YouTube Video | YouTube Studio"
excerpt: "Upload a second audio track in YouTube Studio. Learn how to sync your dub, match its loudness to the original, and replace an automatic dub."
date: "2026-12-22T16:08:18"
modified: "2026-12-22T16:08:18"
locale: "en"
translationKey: "video:7vlZF3QhovQ"
category: "video-tutorial"
relatedPosts: ["/youtube-tips-en/youtube-already-translates-your-titles-badly-youtube-studio/", "/youtube-tips-en/youtubes-new-expressive-speech-ai-better-than-human-dubs/", "/youtube-tips-en/youtube-updates-mla-improved-brand-connections-and-community-overhaul-in-studio-mobile/"]
image: "https://i.ytimg.com/vi/7vlZF3QhovQ/maxresdefault.jpg"
authorName: "Martin Koytek"
sourceUrl: "https://www.youtube.com/watch?v=7vlZF3QhovQ"
video:
  youtubeId: "7vlZF3QhovQ"
  embedUrl: "https://www.youtube.com/embed/7vlZF3QhovQ"
  watchUrl: "https://www.youtube.com/watch?v=7vlZF3QhovQ"
  thumbnailUrl: "https://i.ytimg.com/vi/7vlZF3QhovQ/maxresdefault.jpg"
sources:
  - title: "Titles, descriptions and thumbnails in other languages"
    url: "https://youtu.be/sdiDuqNw8fc"
  - title: "The version with an AI voice"
    url: "https://youtu.be/qKjWYxOfqg8"
  - title: "YouTube Help on multilingual audio"
    url: "https://support.google.com/youtube/answer/13338784"
postCta:
  text: "Find more practical guides to YouTube Studio in our {page}."
  pagePath: "/en/youtube-tips/"
  pageTitle: "YouTube Tips & Tricks"
---

<!-- kwm:article:start -->
With a second audio track, you can publish one YouTube video in two languages on the same channel. YouTube can play the track that matches a viewer’s preferred language, and viewers can switch tracks from the player’s settings.

## Add an audio track in YouTube Studio

Check **Settings → Channel → Feature eligibility** and make sure **Advanced features** is enabled. In the video’s details, check that the original language is set correctly under **Show more**. Martin found that the player on one of his videos still showed the wrong language even after the setting in Studio was correct.

1. Open **YouTube Studio → Languages** on a computer and select the video.
2. Choose **Add language** and select the language of your dub.
3. Beside **Dub**, choose **Add → Select file**. Upload an audio-only file roughly the same length as the video.
4. Click **Publish**. When processing finishes, open the watch page and check **Settings → Audio track**.

## Keep the new voice in sync

Duplicate your editor’s timeline, mute the original voice, and record the dub on its own track. Keep the music and sound effects at the same points and levels. YouTube may remove a secondary track if it detects copyrighted material that differs from the original. The picture stays the same, so trimming the overall timeline can throw every later line out of sync.

If a translated line runs long, shorten its pauses, then try starting the line slightly earlier where the picture allows it. Martin sped up only two lines, by about 10% at most. If a line still runs long, shorten the wording. Export the audio to the same endpoint as the video.

If you only have a finished mix, the video shows one way to recover the background audio in DaVinci Resolve Studio. Split a stereo mix into two mono tracks, apply **Dialogue Separator** to both tracks in the Inspector, and mute voice and ambience. The music may lose some detail where the original voice was talking, which the new voice can help cover. Keeping a separate export of your music and effects makes future dubs easier.

## Match the original’s loudness

Compare both tracks before uploading. In the tutorial, the original measured −14.3 LUFS and the raw dub measured −18.9 LUFS. In Resolve’s **Deliver → Audio** settings, the YouTube preset with **Normalize to standard** produced −19.9 LUFS because it hit the peak limit. **Optimize to standard** produced −14.7 LUFS, closer to the original. If the original is quieter, aim to match that level. Martin exported a 24-bit WAV using the **Audio Only** preset.

## Replace an existing automatic dub

If YouTube already generated a dub in the language you want, delete that track from the language’s **Audio** menu before uploading your own. The old track can disappear while the replacement is still processing. Martin’s two examples took about 13 minutes and two and a half hours, so choose a time when you can afford a gap.

You can also [add your own translated title, description and thumbnail](/youtube-tips-en/youtube-already-translates-your-titles-badly-youtube-studio/). Once viewers have had time to use the new track, compare views and watch time by language under **Analytics → Advanced mode → Audio track**.
<!-- kwm:article:end -->

<!-- kwm:transcript:start -->
## Transcript

[The same sentence, switching from English to German.]

Same video, two languages. And both of them are me. No AI this time. That’s a second audio track on a normal YouTube video. If YouTube thinks your audience prefers German, they’ll get the German audio. As a creator, you can offer both languages on a single channel. Here’s how you make that track and how you get it into YouTube.

The short version first. Open YouTube Studio on a computer. In the menu on the left, click **Languages**, then click the video you want to change. Click **Add language** and pick yours. Next to **Dub**, click **Add**. Choose **Select file**, pick your audio, and click **Publish**. That’s all the clicking there is.

Before that, you need two things. An audio file, sound only, roughly as long as your video, and advanced features on your channel. On December 11, YouTube said this was going out to every channel that had advanced features unlocked. If you looked for it during the last year and it wasn’t there, look again now. And if you already have the finished audio file, you can stop watching here. Good luck. You might need it.

The clicks were never my problem. One of my videos is stuck with the wrong language. On another one, YouTube’s own dub was sitting where mine should go. And my raw export was a lot quieter than the video. So we’ll go through it in the order you need it, on a real video from this channel, the one about translated titles. It’s in English, and it gets a German track now.

First, do you even have it? In Studio, go to **Settings → Channel → Feature eligibility**. **Advanced features** has to say **Enabled**. A verified phone number isn’t enough. YouTube also wants some channel history. Or you verify with an ID or a video. That’s quicker.

Before you upload anything, check the language of the video itself. This is my HUD tutorial. I speak English in it all the way through. In YouTube Studio, the video language said English. In the player it said German (original), and it’s been like that for two weeks. Set the language where you upload the video, in the details under **Show more**. If yours is wrong, correct it anyway. According to YouTube, that at least gets the auto-dubs redone. I just can’t promise you that the label follows. Mine didn’t.

Now you need somebody who speaks the other language. You can pay for that or use AI. I did that in another video. Today I’ll do it myself. I’m German, so that’s the cheap option. If you don’t speak the language, please don’t just read it out anyway. People will hear that.

Let’s build the file. I’m in DaVinci Resolve, but the idea is the same in every editor. In the best case, your voice is on one track and your music is on another. Duplicate the timeline. In the copy, mute the English voice and put a new one on its own track. Leave the music alone. Same goes for sound effects. Same songs, same spot, same volume. If YouTube detects that the copyrighted content in your second track is different from the original, the file may get removed. That’s how they put it in the help article.

If there’s a song at about two minutes in the original, you need the same song at the same two minutes in your dubbed version. Please don’t cut anything. People will still see your original video. Just the sound changes. If you take out two seconds here, everything after that is two seconds off. Keep it in sync with the video.

German needs a little bit more room than English. I had 62 lines, and 14 of them were too long. Each German line starts where the English one starts because that’s where the picture changes. If a line runs over, I shorten the pauses first. If that’s not enough, it starts a little early, half a second at most. Only then do I speed it up. That was two lines and about 10% speed-up at most. If you need more than that, cut out words. And the file ends where the video ends. YouTube says roughly the same length. I make it the exact same length so I don’t have to think about it.

What if all you have is the finished video? Voice and music in one file, the project long gone. Then you have to separate them. In Resolve there’s **Dialogue Separator**. You need the paid version, and it only works on mono tracks. Split a stereo file into two mono tracks first, then put it on both. Click on the track, not the clip, or it won’t show up in the Inspector. Switch it on, then mute voice and ambience. With only the voice muted, there was more of me left in there.

[The mixed audio plays, followed by the version with the voice removed.]

In the gaps, the music is almost untouched. Where I was talking, it took a hit. But that’s exactly where the new voice goes, so it’s usable. Next time, export your music on its own. It’s one extra export, and it only takes a couple of seconds.

Next problem. My raw export has −18.9 LUFS. The video online has −14.3. LUFS is basically how loud the whole thing feels. Somebody switches to German and has to reach for the volume.

[English and German tracks play in turn.]

On the **Deliver** page, under **Audio**, switch on **Normalize Audio** and pick **YouTube**. That’s roughly −14. There are two options. **Normalize to standard** was already selected, so I took it, and my file came out at −19.9. Even quieter. It stops as soon as the loudest peak hits the limit. **Optimize to standard** gave me −14.7, so I took that one. If your original is a lot quieter than −14, match that instead.

Then export. There’s a preset called **Audio Only**. Choose 24-bit WAV, and check that **Optimize** is still on. YouTube took the WAV. It also lists MP3 and FLAC if you need a smaller file. Compare the length with your video. Mine are both 5 minutes 53 seconds. If yours is a few seconds off, find out why. Otherwise, you find out in the comments.

Now the upload. There’s already a German track on this video. That’s YouTube’s own auto-dub, and as long as it’s there, you can’t add your own. Listen to the first sentence. In English, I say *Dreadmoor*. The auto-dub says, “Das ist mein Video über Dredge, ein Horror-Angelspiel.” It says *Dredge*, and that’s the wrong game, in the video about YouTube getting exactly that wrong.

I click the language, German, then **Audio**, the three dots, and **Delete**. Delete means gone. You can’t bring it back. If you want to keep it, record it first. Stay in this window because now there’s an **Add** button. Select the file and publish, then hit **Update**. Mine only said **Deleting** after that. Then it showed **Add** again, as if my upload had never happened. I clicked it again, but you don’t have to. Wait a few seconds, and it’ll say **Processing**. While that window’s open, put your own title and description in there too. How that works is in the other video.

Then you wait. Studio will say **Processing**. On my factory tutorial, that was about two and a half hours. In that time, the video had no English track at all. The old one was gone and mine wasn’t there yet. Don’t do it on the day your video is taking off. This one took about 13 minutes, but it’s the same thing. I checked in between, and there was no German in the player.

When it’s done, check it on the video page. Gear icon, then **Audio track**. If you want to know whether anybody listens to it, go to **Analytics → Advanced mode → Audio track**. Then you get views and watch time per language. Give it a few weeks to gather data. This video has a German track too, by the way. That’s also me. Switch over to it and tell me in the comments where it doesn’t fit. Take care and bye-bye.
<!-- kwm:transcript:end -->
