# Phelan’s workbench in Build 254

The card discussions are fictional conversations. The expanded notes on each card point to the source for that discussion. The images on the Tree follow the game’s Thoth deck. The older tables remain part of the discussion.

## Reading the sources

- Open [The Book of Thoth](https://ia902209.us.archive.org/2/items/AleisterCrowleyTheBookOfThoth/Aleister%20Crowley%20-%20The%20book%20of%20Thoth.pdf) to the numbered trump in Part II. Compare [777](https://archive.org/download/Birdsfrogsandmirrors/AleisterCrowley-Liber777.pdf), columns II and XIV, rows 15 and 28, with [the New Comment on I.57](https://archive.org/download/Birdsfrogsandmirrors/AleisterCrowley-TheOldAndNewCommentariesToLiberAl.pdf). The table pairs Heh with IV and Tzaddi with XVII. [Liber AL](https://lib.oto-usa.org/libri/liber0220.html) I.57 excludes Tzaddi from the Star. The commentary makes the exchange explicit. Phelan asks what else must move in the diagram.
- For the Magus, read [Liber B vel Magi](https://lib.oto-usa.org/libri/liber0001.html), sections 00 through 18. Compare the nail in [Liber CL](https://lib.oto-usa.org/libri/liber0150.html), Of Liberty, with the nails in the Hierophant. For the swan, see [Liber LXV](https://lib.oto-usa.org/libri/liber0065.html) II.17 through 25.
- For Adjustment, follow the three consecutive passages in [Liber Aleph](https://sacred-texts.com/oto/aleph_index.htm), starting with *De Gramine Sanctissimo Arabico*, then *Sequitur de hac re* and *Conclusio de hoc Modo Sanctitatis*. Compare the example of a relative measure with the limit of the method of opposites.
- The vine and the psalm are from [Lévi’s sixth paradox](https://original.sacred-texts.com/eso/levi/phs/phs09.htm). Treat [Crowley’s account of earlier lives](https://hermetic.com/crowley/magick-without-tears/mwt_37) as his claim. The Moon’s loose note uses the [University of Pennsylvania entry for Nanna/Suen/Sîn](https://oracc.museum.upenn.edu/amgg/listofdeities/nannasuen/).
- The passage about past experience and human limits belongs to [Magick in Theory and Practice, introduction, theorem 12](https://hermetic.net/crowley/book-4/defs). Compare [Chabrier’s report as reproduced by Dillon](https://www.thestartandtheend.com/aleister-crowley-was-a-hypnotist/) with [his thesis on hypnosis](https://www.thestartandtheend.com/aleister-crowley-was-a-hypnotist-2/). Use [the blog index and comparison](dillon-reading.md) for his other writings.

## Terms in the production build

Run `npm run build` and then `node scripts/count-lore.mjs`. The script counts case-insensitive, whole terms in distinct JavaScript strings and template fragments. It includes optional, Debug and interface text. A multi-word phrase can contribute to two rows. Numbers may have other meanings. Players see different selections depending on where they go and how often they return.

| Term | Mentions | Distinct fragments |
| --- | ---: | ---: |
| Crowley | 987 | 952 |
| Aleister Crowley | 117 | 117 |
| The Beast | 31 | 31 |
| Uncle Al | 34 | 33 |
| 777 | 235 | 219 |
| 666 | 74 | 65 |
| 93 | 393 | 297 |
| Thelema | 246 | 243 |
| Thelemic | 70 | 69 |
| Magick | 166 | 156 |
| True Will | 96 | 95 |
| Love under will | 50 | 49 |
| Do what thou wilt | 48 | 48 |
| Liber AL | 317 | 314 |
| The Book of the Law | 45 | 45 |
| Thoth | 454 | 446 |
| Tarot | 193 | 188 |
| Qabalah | 117 | 117 |
| Nuit | 208 | 201 |
| Hadit | 121 | 117 |
| Ra-Hoor-Khuit | 69 | 68 |
| Aiwass | 48 | 48 |
| Agape | 91 | 90 |
| Holy Guardian Angel | 61 | 58 |
| Hypnotism | 22 | 22 |
| Hypnosis | 40 | 40 |
