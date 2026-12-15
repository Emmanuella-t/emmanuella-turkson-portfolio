import { CaseStudyContext } from "@/components/site/basics";
import { CASE_STUDIES } from "@/data/site";
import CareerMatchCaseStudy from "@/components/case-study/career-match/CareerMatchCaseStudy";

export default function CareerMatch() {
  return (
    <>
      <CaseStudyContext study={CASE_STUDIES.careerMatch} crossLink={{ label: "See the engineering project", to: CASE_STUDIES.careerMatch.project }} />
      <CareerMatchCaseStudy />
    </>
  );
}
