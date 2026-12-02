# Generates the Thai voiceover lines with edge-tts (voice th-TH-NiwatNeural).
import asyncio, os, ssl, sys, subprocess, json
_orig = ssl.create_default_context
CA = os.environ.get("TTS_CA_BUNDLE")
if CA:
    ssl.create_default_context = lambda *a, **k: _orig(cafile=CA)
import edge_tts
LINES = [
 "นั่งหน้าจอทั้งวัน ปวดตา ปวดคอ ใช่ไหมครับ",
 "บอสหมูเปลี่ยนมาใช้จอ เอ็มเอสไอ โปร ยี่สิบห้านิ้ว ตัวนี้เลยครับ",
 "มีโหมดถนอมสายตา อายส์เออร์โก ทำงานยาวๆ ก็สบายตาขึ้น",
 "ขาตั้งปรับความสูงได้ ตั้งให้พอดีระดับสายตา คอไม่ต้องก้ม",
 "จอไอพีเอส สีสวยทุกมุมมอง แถมร้อยสี่สิบสี่เฮิรตซ์ เล่นเกมก็ลื่น",
 "คุ้มขนาดนี้ กดตะกร้าด้านล่าง ดูราคาได้เลยครับ",
]
out = sys.argv[1]
async def main():
    durs = []
    for i, t in enumerate(LINES, 1):
        p = f"{out}/vo{i}.mp3"
        await edge_tts.Communicate(t, "th-TH-NiwatNeural", rate="+12%", pitch="-4Hz",
                                   proxy=os.environ.get("HTTPS_PROXY")).save(p)
        d = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]))
        durs.append(round(d, 2))
    print(json.dumps(durs))
asyncio.run(main())
