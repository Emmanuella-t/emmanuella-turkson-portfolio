import RiseCaseStudy from "@/components/case-study/rise/RiseCaseStudy";
import { CaseStudyContext } from "@/components/site/basics";
import { CASE_STUDIES } from "@/data/site";

export default function RiseBySynchrony() {
  return (
    <>
      <CaseStudyContext study={CASE_STUDIES.rise} />
      <RiseCaseStudy />
    </>
  );
}
