export default function GamesPage() {
  return (
    <>
      <div
        className="ml-[20%] mr-[20%] rounded-[20px]"
        style={{ backgroundColor: "rgba(0,0,0,0.616)" }}
      >
        <div className="title" style={{ color: "rgb(255,196,0)" }}>
          {" "}
          VESSE
          <span style={{ color: "red" }} className="title">
            L
          </span>
        </div>
        <br />
      </div>
      <br />
      <div className="bg-[rgba(0,0,0,0.616)] ml-[20%] mr-[20%] rounded-[20px]">
        <img
          src="/pics/vesselimg.png"
          className="max-w-150 h-auto rounded-[10px] m-7.5 justify-self-center"
        />

        <div className="smalltitle" style={{ color: "gold" }}>
          <span className="text-[red]">A</span>bout
        </div>

        <div className="bio" style={{ color: "rgb(182,119,2)" }}>
          me and three other people including farhad immune to logic and ,,,
          made vessel , vessel is a puzzle game , while playing the game you
          look for diffrent things that could fill your missing piece and the
          longer you go on the stronger the foes you face gets while the journy
          to find your missing piece continues.
        </div>
        <br />
        <div className="smalltitle" style={{ color: "gold" }}>
          SCREEN<span className="text-[red]">S</span>HOTS
        </div>
        <div className="flex">
          <img src="/pics/SS1VESSEL.Png" className="image" />
          <img src="/pics/SSVESSEL.png" className="image" />
        </div>
        <br />
        <div className="smalltitle" style={{ color: "gold" }}>
          {" "}
          GAME <span className="text-[red]">C</span>RAFT{" "}
        </div>

        <div className="bio" style={{ color: "rgb(182,119,2)" }}>
          this game was made for the gamecraftVI gamejam which lasted 1 week and
          was hosted by the computer enginnering university of amir kabir ,
          there was 83 games in total and our game vessel managed to get the
          third place.
        </div>
        <br />
        <div className="smalltitle" style={{ color: "gold" }}>
          {" "}
          MY <span className="text-[red]">R</span>OLE
        </div>

        <div className="bio" style={{ color: "rgb(182,119,2)" }}>
          my job was doing the arts and the pixel arts of the game , the process
          was quite enjoyable but took way longer than i had expected.
        </div>
        <br />
        <a
          href="/pics/vesselcertif"
          className="mainlink"
          style={{ color: "yellow", fontSize: "200%" }}
        >
          my certificate
        </a>
        <a
          href="https://immunetologic.itch.io/vessel"
          style={{ fontSize: "200%", color: "red" }}
          className="mainlink"
        >
          itch.io page
        </a>
        <a
          href="/"
          style={{ color: "yellow", fontSize: "200%" }}
          className="mainlink"
        >
          {" "}
          back to portfolio
        </a>
      </div>
    </>
  );
}
