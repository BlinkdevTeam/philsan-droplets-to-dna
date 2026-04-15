import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const email = body.email || "unknown";

    await db.query(
      `INSERT INTO seminar_feedback_responses (

        email,

        sector,
        sector_other,
        role,
        role_other,
        years_experience,

        relevance_work,
        nutrigenomics_applicability,
        feed_efficiency_relevance,
        industry_alignment,
        industry_challenge,

        nutrigenomic_clarity,
        bioemulsifier_gene_link,
        data_credibility,
        technical_depth,
        science_to_performance,
        valuable_concept,

        speaker_expertise,
        clarity_of_explanation,
        industry_examples,
        engagement,
        practical_translation,
        speaker_appreciation,

        digestion_understanding,
        gene_expression_understanding,
        formulation_evaluation,
        actionable_insights,
        formulation_change,

        adoption_likelihood,
        adoption_factors,
        adoption_factors_other,
        concerns,
        concerns_other,

        seminar_organization,
        time_allocation,
        visual_materials,
        audio_quality,

        future_topics,
        future_topics_other,

        overall_rating,
        recommendation_score,
        future_seminars,
        final_comment

      ) VALUES (

        ?, ?, ?, ?, ?, ?, 
        ?, ?, ?, ?, ?, 
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, 
        ?, ?, ?, ?

      )`,
      [

        email,

        body.sector,
        body.sector_other,
        body.role,
        body.role_other,
        body.years_experience,

        body.relevance_work,
        body.nutrigenomics_applicability,
        body.feed_efficiency_relevance,
        body.industry_alignment,
        body.industry_challenge,

        body.nutrigenomic_clarity,
        body.bioemulsifier_gene_link,
        body.data_credibility,
        body.technical_depth,
        body.science_to_performance,
        body.valuable_concept,

        body.speaker_expertise,
        body.clarity_of_explanation,
        body.industry_examples,
        body.engagement,
        body.practical_translation,
        body.speaker_appreciation,

        body.digestion_understanding,
        body.gene_expression_understanding,
        body.formulation_evaluation,
        body.actionable_insights,
        body.formulation_change,

        body.adoption_likelihood,
        (body.adoption_factors || []).join(","),
        body.adoption_factors_other,
        (body.concerns || []).join(","),
        body.concerns_other,

        body.seminar_organization,
        body.time_allocation,
        body.visual_materials,
        body.audio_quality,

        (body.future_topics || []).join(","),
        body.future_topics_other,

        body.overall_rating,
        body.recommendation_score,
        body.future_seminars,
        body.final_comment,
      ]
    );

    return Response.json({ success: true });
  } catch (err: unknown) {
    return new Response(
      JSON.stringify({
        error: "Insert failed",
        details: err instanceof Error ? err.message : String(err),
      }),
      { status: 500 }
    );
  }
}