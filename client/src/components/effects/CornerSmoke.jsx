import "./CornerSmoke.css";

function CornerSmoke() {
  return (
    <div className="corner-smoke-layer" aria-hidden="true">
      <div className="corner-emitter corner-left">
        <span className="cm-puff cm-a" />
        <span className="cm-puff cm-b" />
        <span className="cm-puff cm-c" />
      </div>
      <div className="corner-emitter corner-right">
        <span className="cm-puff cm-a" />
        <span className="cm-puff cm-b" />
        <span className="cm-puff cm-c" />
      </div>
    </div>
  );
}

export default CornerSmoke;
