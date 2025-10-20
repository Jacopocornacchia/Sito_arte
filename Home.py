import streamlit as st
from datetime import datetime
from streamlit_autorefresh import st_autorefresh
import base64



def main():

    st.set_page_config(page_title="Alone", layout="centered")
    st.markdown("""
        <style>
        .block-container {
            padding-top: 0rem;
        }
        header {
            visibility: hidden;
        }
        </style>
    """, unsafe_allow_html=True)
    # st.markdown("""
    # <style>
    # /* container principale full screen */
    # [data-testid="stAppViewContainer"] {     /* altezza viewport */
    #     min-height: 100vh;
    #     height: 100%;
    #     padding: 0;
    #     margin: 0;
    #     overflow: hidden;    /* nasconde scrollbar verticale */
    # }
    #
    # /* container per centrare contenuto */
    # .fullscreen-center {
    #     display: flex;
    #     justify-content: center;  /* centra orizzontalmente */
    #     align-items: center;      /* centra verticalmente */
    #     height: 100%;             /* occupa tutto il container */
    #     text-align: center;
    # }
    #
    # </style>
    # """, unsafe_allow_html=True)

    st.markdown("""
    <style>
    
    [data-testid="stAppViewContainer"] {     /* altezza viewport */
        height: auto;        /* lascia che si adatti */
        padding: 0 ! important;
        margin: 0 !important;
        min-height: 0 !important; /* rimuove l’altezza minima predefinita */
        overflow: hidden;    /* nasconde scrollbar verticale */
    }

    /* Wrapper flessibile per centrare il contenuto verticale e orizzontale */
    .center-wrapper {
        display: flex;
        flex-direction: column; 
        justify-content: flex-start;
        align-items: center;      /* centra orizzontalmente */
        text-align: center;
    }
    /* stile delle colonne interne */
    .countdown-col {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;  /* centra verticalmente numeri e label */
        align-items: center;      /* centra orizzontalmente numeri e label */
        margin: 0 1vw;                /* spazio tra le colonne */
    }
        /* font numeri countdown responsivi */
    .countdown-number {
        font-size: clamp(24px, 10vw, 80px);
        font-weight: bold;
        color: rgb(110,110,110);
    }
    
    /* font label responsivi */
    .countdown-label {
        font-size: clamp(12px, 3vw, 32px);
        color: rgb(110,110,110);
    }
    /* media query per smartphone stretti */
    @media (max-width: 500px) {
        .countdown-number { font-size: 15vw; }
        .countdown-label { font-size: 5vw; }
    }
</style>
    """, unsafe_allow_html=True)

    def add_bg_from_local(image_file):
        with open(image_file, "rb") as f:
            encoded = base64.b64encode(f.read()).decode()
        css = f"""
        <style>
        [data-testid="stAppViewContainer"] {{
            background-image: url("data:image/png;base64,{encoded}");
            background-size: cover;
            background-position: center;
        }}
        [data-testid="stHeader"], [data-testid="stToolbar"] {{
            background: rgba(0,0,0,0);
        }}
        </style>
        """
        st.markdown(css, unsafe_allow_html=True)

    add_bg_from_local("Background_corto.png")

    # Imposta durata countdown in secondi
    target_date = datetime(2025,9,23,22,00,00)
    now = datetime.now()
    remaining = target_date - now
    st_autorefresh(interval=1000)


    if remaining.total_seconds() <= 0:

        # Apri il file audio in modalità binaria
        with open("Audio_Marta.aac", "rb") as f:
            audio_bytes = f.read()

        # Wrapper che centra tutto
        st.markdown("<div class='center-wrapper'>", unsafe_allow_html=True)
        st.markdown("<div style='height:20vh;'></div>", unsafe_allow_html=True)

        # Mostra il player audio
        # st.audio(audio_bytes, format="audio/aac")

        st.markdown("""
        <style>
        audio::-internal-media-controls-download-button { display:none; }
        audio::-webkit-media-controls-download-button { display:none; }
        audio::-webkit-media-controls-playback-rate-button { display:none; }
        audio::-webkit-media-controls-enclosure { overflow:hidden; }
        audio::-webkit-media-controls-panel { background-color: transparent; }
        </style>
        """, unsafe_allow_html=True)
        # Codifica in base64
        audio_base64 = base64.b64encode(audio_bytes).decode()

        # Player HTML senza opzione di download
        audio_html = f"""
        <audio controls controlsList="nodownload noplaybackrate nofullscreen" style="width: 600px; height: 40px;">
          <source src="data:audio/mp3;base64,{audio_base64}" type="audio/mp3">
          Il tuo browser non supporta l'audio.
        </audio>
        """

        st.markdown(audio_html, unsafe_allow_html=True)

        st.markdown("</div>", unsafe_allow_html=True)

    else:
        days = remaining.days
        hours, remainder = divmod(remaining.seconds, 3600)
        minutes, seconds = divmod(remainder, 60)
        # Wrapper che centra tutto
        st.markdown("<div class='center-wrapper'>", unsafe_allow_html=True)
        a,b,c,d = st.columns (4)

        with a:
            st.markdown(
                f"<div class='countdown-col'><div class='countdown-number'>{days}</div><div class='countdown-label'>giorni</div></div>",
                unsafe_allow_html=True)
        with b:
            st.markdown(
                f"<div class='countdown-col'><div class='countdown-number'>{hours:02d}</div><div class='countdown-label'>ore</div></div>",
                unsafe_allow_html=True)
        with c:
            st.markdown(
                f"<div class='countdown-col'><div class='countdown-number'>{minutes:02d}</div><div class='countdown-label'>minuti</div></div>",
                unsafe_allow_html=True)
        with d:
            st.markdown(
                f"<div class='countdown-col'><div class='countdown-number'>{seconds:02d}</div><div class='countdown-label'>secondi</div></div>",
                unsafe_allow_html=True)

        # with a:
        #     st.markdown(
        #         f"""
        #         <div style='text-align:center'>
        #             <span style='font-size:64px; font-weight:bold;'>{days}</span><br>
        #             <span style='font-size:24px;'>Giorni</span>
        #         </div>
        #         """,
        #         unsafe_allow_html=True
        #     )
        # with b:
        #     st.markdown(
        #         f"""
        #         <div style='text-align:center;color: rgb(110, 110, 110)'>
        #             <span style='font-size:64px; font-weight:bold;'>{hours:02d}</span><br>
        #             <span style='font-size:24px;'>Ore</span>
        #         </div>
        #         """,
        #         unsafe_allow_html=True
        #     )
        # with c:
        #     st.markdown(
        #         f"""
        #         <div style='text-align:center; color: rgb(209, 160, 84)'>
        #             <span style='font-size:64px; font-weight:bold;'>{minutes:02d}</span><br>
        #             <span style='font-size:24px;'>Minuti</span>
        #         </div>
        #         """,
        #         unsafe_allow_html=True
        #     )
        # with d:
        #     st.markdown(
        #         f"""
        #         <div style='text-align:center; color: rgb(255, 255, 255)';>
        #             <span style='font-size:64px; font-weight:bold;'>{seconds:02d}</span><br>
        #             <span style='font-size:24px;'>Secondi</span>
        #         </div>
        #         """,
        #         unsafe_allow_html=True
        #     )
        #
        # st.markdown("</div>", unsafe_allow_html=True)


if __name__ == "__main__":
    main()