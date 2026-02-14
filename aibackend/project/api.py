import os
from typing import List
from gtts import gTTS
from ninja import NinjaAPI
from django.conf import settings


from .models import Post
from .schema import PostSchema, TTSSchema 

api = NinjaAPI()

@api.post("/text-to-audio", response={200: dict, 500: dict})
def text_to_audio(request, data: TTSSchema):
    """
    Converts text to speech and returns the URL of the generated MP3 file.
    """
    if not os.path.exists(settings.MEDIA_ROOT):
        try:
            os.makedirs(settings.MEDIA_ROOT)
        except Exception as e:
            return 500, {"message": f"Could not create media directory: {str(e)}"}
    filename = "speech.mp3"
    file_path = os.path.join(settings.MEDIA_ROOT, filename)
    try:
        tts = gTTS(text=data.text, lang='en')
        tts.save(file_path)
    except Exception as e:
        return 500, {"message": f"TTS generation failed: {str(e)}"}
    audio_url = request.build_absolute_uri(settings.MEDIA_URL + filename)
    
    return 200, {"message": "Success", "audio_url": audio_url}


     
