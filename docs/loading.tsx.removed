import { MiniEcg, StateBackdrop } from "@/components/state/state-screen";
import "@/components/state/state-pages.css";

export default function PublicLoading() {
  return (
    <div aria-busy="true" className="state-loading" role="status">
      <StateBackdrop />
      <div className="state-loading__inner">
        <div className="state-spinner"><MiniEcg /></div>
        <p aria-hidden="true" className="state-loading__label">Loading<span>.</span><span>.</span><span>.</span></p>
        <span className="state-sr">Loading page content</span>
        <div aria-hidden="true" className="state-skeletons">
          {[0, 1, 2, 3].map((index) => <div className="state-skeleton" key={index} style={{ "--i": index } as React.CSSProperties} />)}
        </div>
      </div>
    </div>
  );
}
