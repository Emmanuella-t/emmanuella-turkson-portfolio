import { CaseStudyContext } from "@/components/site/basics";
import { CASE_STUDIES } from "@/data/site";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import { caseStudyById } from "@/data/caseStudies";

export default function MEDEdge() {
  return (
    <>
      <CaseStudyContext study={CASE_STUDIES.mededge} />
      <CaseStudyPage study={caseStudyById.mededge} />
    </>
  );
}
