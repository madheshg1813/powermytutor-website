import asyncio, json, subprocess, edge_tts
L=[("night","You teach all evening. Then the paperwork starts."),
("mess","A register. A fee book. And parents who keep calling."),
("one","Put all of it in one app."),
("teach","Choose what you teach. Karate, swimming, music or tuition. The app changes to match."),
("absent","In class, tap who is missing. A message to each parent is ready to send."),
("belt","Tick off each skill, and see who is ready for the next belt."),
("fees","Every month, the invoices are made for you. And you can see who hasn't paid."),
("parents","Parents see all of it on their own phone."),
("end","Try it free for five days. No card needed.")]
async def one(k,t):
    c=edge_tts.Communicate(t,voice="en-IN-NeerjaExpressiveNeural",rate="+2%",boundary="WordBoundary"); w=[]
    with open(f"film/voice/{k}.mp3","wb") as f:
        async for x in c.stream():
            if x["type"]=="audio": f.write(x["data"])
            elif x["type"]=="WordBoundary": w.append([round(x["offset"]/1e7,2),x["text"]])
    d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"film/voice/{k}.mp3"],capture_output=True,text=True).stdout)
    return dict(id=k,text=t,dur=round(d,2),words=w)
async def main():
    r=await asyncio.gather(*[one(*x) for x in L]); json.dump(r,open("film/voice/lines.json","w"),indent=1)
    for x in r: print(x["id"],x["dur"]," ".join(f"{a}:{b}" for a,b in x["words"]))
asyncio.run(main())
