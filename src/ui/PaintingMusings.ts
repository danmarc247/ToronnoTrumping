// Session-only rotation. Never add art clicks to the serialized game.
export class PaintingMusings {
  private readonly paintingVisits = new Map<number,number>();

  next(index:number, name:string) {
    const thoughts = [
      'I wonder who carried this up the stairs at ' + name + '. I can barely manage my own coat.',
      'A whole afternoon in a patch of paint no bigger than my thumbnail. I know that sort of work.',
      'Stand close enough and it all comes apart. Two paces back and there it is again.',
      'I should like to paint the view from the sewing room. I’d have to invent the window.',
      'Someone dusts the top of that frame. Nobody ever signs their name up there.',
      'I came to ' + name + ' with a perfectly good question. What on earth was it?',
      'A little crooked. If I straighten it, I shall have to stay and straighten the rest.',
      'There’s a shade in there I’ve been trying to match in silk since February.',
      'Would it look the same in my room? It would certainly look larger.',
      'I’ve spent twelve hours making something a stranger will wear. This fellow got to put his name on it.',
      'I ought to bring a folding stool next time. I do my best looking sitting down.',
      'The frame casts a real shadow. Everything inside has to make do with a painted one.'
    ];
    const visit = this.paintingVisits.get(index) ?? 0;
    this.paintingVisits.set(index,visit+1);
    return thoughts[(index+visit)%thoughts.length];
  }
}
