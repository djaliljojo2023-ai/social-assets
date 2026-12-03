"""Compose original background tracks (MIDI via pretty_midi) and render them with FluidSynth (FluidR3 GM)."""
import pretty_midi as pm, subprocess, sys, random
SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
N = lambda name: pm.note_name_to_number(name)

def inst(midi, program, drum=False, name=''):
    i = pm.Instrument(program=program, is_drum=drum, name=name); midi.instruments.append(i); return i

def add(i, pitch, start, dur, vel):
    i.notes.append(pm.Note(velocity=int(max(1, min(127, vel))), pitch=pitch, start=start, end=start + dur))

def chord_tones(root, quality):
    r = N(root)
    return [r, r + (3 if quality == 'm' else 4), r + 7]

def compose(style, seconds, seed=1):
    random.seed(seed)
    S = {
     # bpm, progression (root, quality) per bar, instruments
     'warm':    dict(bpm=78,  prog=[('A3','m'),('F3',''),('C4',''),('G3','')], lead=0,  pad=49, bass=42, arp=True,  drums=False, key_hi=12),
     'mystery': dict(bpm=72,  prog=[('D3','m'),('A#2',''),('G2','m'),('A2','')], lead=0, pad=49, bass=43, arp=True, drums='pulse', key_hi=12),
     'kids':    dict(bpm=112, prog=[('C4',''),('A3','m'),('F3',''),('G3','')], lead=9,  pad=48, bass=32, arp=True, drums='light', key_hi=12),
     'bright':  dict(bpm=116, prog=[('F3',''),('C4',''),('D4','m'),('A#3','')], lead=12, pad=48, bass=33, arp=True, drums='pop', key_hi=12),
     'inspire': dict(bpm=96,  prog=[('G3',''),('D4',''),('E4','m'),('C4','')], lead=0,  pad=49, bass=33, arp=True, drums='pop', key_hi=12),
    }[style]
    m = pm.PrettyMIDI(initial_tempo=S['bpm'])
    beat = 60 / S['bpm']; bar = beat * 4
    pad = inst(m, S['pad'], name='pad'); lead = inst(m, S['lead'], name='lead'); bass = inst(m, S['bass'], name='bass')
    arp = inst(m, 0 if style != 'kids' else 11, name='arp')
    dr = inst(m, 0, drum=True) if S['drums'] else None
    bars = int(seconds / bar) + 2
    melody_scale = None
    for b in range(bars):
        root, q = S['prog'][b % len(S['prog'])]
        t0 = b * bar
        tones = chord_tones(root, q)
        intro = b == 0
        for p in tones:  # sustained pad
            add(pad, p, t0, bar, 48 if not intro else 34)
        add(bass, tones[0] - 12, t0, beat * 2, 70); add(bass, tones[0] - 12, t0 + beat * 2, beat * 2, 62)
        # arpeggio in 8ths (16ths for bright styles)
        step = beat / 2 if style in ('warm', 'mystery', 'inspire') else beat / 4 if style == 'bright' else beat / 2
        pattern = [0, 1, 2, 1, 2 + 0, 1, 2, 1] if style != 'mystery' else [0, 2, 1, 2, 0, 2, 1, 2]
        k = 0; t = t0
        while t < t0 + bar - 1e-6:
            idx = pattern[k % len(pattern)]
            p = tones[idx] + S['key_hi'] + (12 if (k % 8 == 4 and style != 'mystery') else 0)
            add(arp, p, t, step * 1.6, (58 if k % 4 == 0 else 46) * (0.7 if intro else 1))
            t += step; k += 1
        # simple lead motif on bars 2+ : chord tones with passing notes
        if b >= 1:
            motif = [(0, 2, 1.5), (2, 1, 1), (3, 0, 1.5), ] if style in ('warm', 'mystery', 'inspire') else [(0, 0, .5), (0.5, 1, .5), (1, 2, 1), (2.5, 1, .5), (3, 2, 1)]
            for (bt, ti, d) in motif:
                p = tones[ti] + 12 + S['key_hi']
                if random.random() < 0.25: p += 2 if q != 'm' else 3
                add(lead, p, t0 + bt * beat, d * beat * 0.95, 72)
        if dr is not None and b >= 1:
            for x in range(4):
                tb = t0 + x * beat
                if S['drums'] == 'pulse':
                    add(dr, 36, tb, .2, 60 if x % 2 == 0 else 40)
                else:
                    add(dr, 36, tb, .2, 82 if x in (0, 2) else 0)
                    add(dr, 38 if S['drums'] == 'pop' else 39, tb, .2, 70 if x in (1, 3) else 0)
                    for h in range(2):
                        add(dr, 42, tb + h * beat / 2, .1, 46 + (10 if h == 0 else 0))
    return m

def render(style, seconds, out, seed=1):
    m = compose(style, seconds, seed)
    mid = out + '.mid'; wav = out + '.raw.wav'
    m.write(mid)
    subprocess.run(['fluidsynth', '-ni', '-g', '0.9', '-R', '1', '-C', '1', '-r', '44100', '-F', wav, SF, mid], check=True, capture_output=True)
    fade = max(0.5, seconds - 1.8)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-t', str(seconds),
                    '-af', f'afade=t=in:d=0.6,afade=t=out:st={fade}:d=1.8,aecho=0.8:0.7:60:0.18,loudnorm=I=-16:TP=-1.5:LRA=11',
                    '-ar', '44100', out], check=True)

if __name__ == '__main__':
    render(sys.argv[1], float(sys.argv[2]), sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 1)
