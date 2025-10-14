import streamlit as st
import time


def main():

    st.set_page_config(page_title="Download Audio", layout="centered")

    st.title("Il tuo audio sarà pronto tra:")

    # Imposta durata countdown in secondi
    countdown_time = 10

    placeholder = st.empty()

    for i in range(countdown_time, 0, -1):
        placeholder.markdown(f"<h1 style='text-align:center'>{i}</h1>", unsafe_allow_html=True)
        time.sleep(1)

    placeholder.markdown("<h1 style='text-align:center'>Forza Lazio</h1>", unsafe_allow_html=True)

    # Apri il file audio in modalità binaria
    with open("Audio_Marta.aac", "rb") as f:
        audio_bytes = f.read()

    # Mostra il player audio
    st.audio(audio_bytes, format="audio/aac")

if __name__ == "__main__":
    main()