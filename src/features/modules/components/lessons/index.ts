import type { AstroComponentFactory } from "astro/runtime/server/index.js"
import A1ArticlesNounsLesson from "./A1ArticlesNounsLesson.astro"
import A1CanTimeRoutinesLesson from "./A1CanTimeRoutinesLesson.astro"
import A1CoreFoundationsLesson from "./A1CoreFoundationsLesson.astro"
import A1DirectionsImperativesLesson from "./A1DirectionsImperativesLesson.astro"
import A1FamilyDescribingPeopleLesson from "./A1FamilyDescribingPeopleLesson.astro"
import A1NumbersDatesPricesLesson from "./A1NumbersDatesPricesLesson.astro"
import A1PrepositionsCoreLesson from "./A1PrepositionsCoreLesson.astro"
import A1PresentContinuousLesson from "./A1PresentContinuousLesson.astro"
import A1PronounsPossessivesLesson from "./A1PronounsPossessivesLesson.astro"
import A1PronunciationIpaLesson from "./A1PronunciationIpaLesson.astro"
import A1QuestionsWhEverydayLesson from "./A1QuestionsWhEverydayLesson.astro"
import A1ThereIsQuantifiersLesson from "./A1ThereIsQuantifiersLesson.astro"
import A1VerbToBeLesson from "./A1VerbToBeLesson.astro"
import A2AdverbsAdjectiveOrderLesson from "./A2AdverbsAdjectiveOrderLesson.astro"
import A2ComparativesSuperlativesLesson from "./A2ComparativesSuperlativesLesson.astro"
import A2DailySurvivalTravelLesson from "./A2DailySurvivalTravelLesson.astro"
import A2FutureFormsLesson from "./A2FutureFormsLesson.astro"
import A2HealthDoctorLesson from "./A2HealthDoctorLesson.astro"
import A2IndefiniteReflexivePronounsLesson from "./A2IndefiniteReflexivePronounsLesson.astro"
import A2ModalsObligationAdviceLesson from "./A2ModalsObligationAdviceLesson.astro"
import A2PastContinuousWhenWhileLesson from "./A2PastContinuousWhenWhileLesson.astro"
import A2PastRegularIrregularLesson from "./A2PastRegularIrregularLesson.astro"
import A2PhrasalVerbsLogicLesson from "./A2PhrasalVerbsLogicLesson.astro"
import A2RestaurantShoppingLesson from "./A2RestaurantShoppingLesson.astro"
import A2SpokenReductionsLesson from "./A2SpokenReductionsLesson.astro"
import A2TooEnoughSoSuchLesson from "./A2TooEnoughSoSuchLesson.astro"
import B1Conditionals012Lesson from "./B1Conditionals012Lesson.astro"
import B1ConfusingVerbsMakeDoLesson from "./B1ConfusingVerbsMakeDoLesson.astro"
import B1ConnectorsStorytellingLesson from "./B1ConnectorsStorytellingLesson.astro"
import B1JobInterviewLesson from "./B1JobInterviewLesson.astro"
import B1ModalsHabitsLesson from "./B1ModalsHabitsLesson.astro"
import B1OpinionsAgreeingLesson from "./B1OpinionsAgreeingLesson.astro"
import B1PerfectContinuousLesson from "./B1PerfectContinuousLesson.astro"
import B1PhrasalSeparableLesson from "./B1PhrasalSeparableLesson.astro"
import B1PrepositionsAdvancedLesson from "./B1PrepositionsAdvancedLesson.astro"
import B1PresentPerfectLesson from "./B1PresentPerfectLesson.astro"
import B1QuestionTagsShortAnswersLesson from "./B1QuestionTagsShortAnswersLesson.astro"
import B1RelativeClausesLesson from "./B1RelativeClausesLesson.astro"
import B1WorkMeetingsEmailsLesson from "./B1WorkMeetingsEmailsLesson.astro"
import B2ColloquialEverydayLesson from "./B2ColloquialEverydayLesson.astro"
import B2Conditionals3MixedLesson from "./B2Conditionals3MixedLesson.astro"
import B2FalseFriendsCollocationsLesson from "./B2FalseFriendsCollocationsLesson.astro"
import B2FuturePerfectContinuousLesson from "./B2FuturePerfectContinuousLesson.astro"
import B2GerundsInfinitivesLesson from "./B2GerundsInfinitivesLesson.astro"
import B2ParticipleClausesLesson from "./B2ParticipleClausesLesson.astro"
import B2PassiveCausativeLesson from "./B2PassiveCausativeLesson.astro"
import B2PhrasalVerbsWorkTechLesson from "./B2PhrasalVerbsWorkTechLesson.astro"
import B2PoliteSofteningRequestsLesson from "./B2PoliteSofteningRequestsLesson.astro"
import B2ReportedSpeechConnectorsLesson from "./B2ReportedSpeechConnectorsLesson.astro"
import B2SmallTalkLesson from "./B2SmallTalkLesson.astro"
import B2WishIfOnlyLesson from "./B2WishIfOnlyLesson.astro"
import C1AdvancedRegisterDiplomacyLesson from "./C1AdvancedRegisterDiplomacyLesson.astro"
import C1ConnectedSpeechLesson from "./C1ConnectedSpeechLesson.astro"
import C1DiscourseMarkersCohesionLesson from "./C1DiscourseMarkersCohesionLesson.astro"
import C1EllipsisShortAnswersLesson from "./C1EllipsisShortAnswersLesson.astro"
import C1InversionCleftModalsLesson from "./C1InversionCleftModalsLesson.astro"
import C1PersuasionDebateIdiomsLesson from "./C1PersuasionDebateIdiomsLesson.astro"
import C2IronyUnderstatementCultureLesson from "./C2IronyUnderstatementCultureLesson.astro"
import C2NuancePragmaticsLesson from "./C2NuancePragmaticsLesson.astro"
import C2RhetoricIdiomaticMasteryLesson from "./C2RhetoricIdiomaticMasteryLesson.astro"
import C2StressChangesMeaningLesson from "./C2StressChangesMeaningLesson.astro"
import HowToNeverForgetLesson from "./HowToNeverForgetLesson.astro"

export const LESSON_COMPONENTS: Record<string, AstroComponentFactory> = {
  "how-to-never-forget": HowToNeverForgetLesson,
  "a1-verb-to-be": A1VerbToBeLesson,
  "a1-core-foundations": A1CoreFoundationsLesson,
  "a1-pronouns-possessives": A1PronounsPossessivesLesson,
  "a1-articles-nouns": A1ArticlesNounsLesson,
  "a1-there-is-quantifiers": A1ThereIsQuantifiersLesson,
  "a1-prepositions-core": A1PrepositionsCoreLesson,
  "a1-present-continuous": A1PresentContinuousLesson,
  "a1-pronunciation-ipa": A1PronunciationIpaLesson,
  "a1-questions-wh-everyday": A1QuestionsWhEverydayLesson,
  "a1-can-time-routines": A1CanTimeRoutinesLesson,
  "a2-past-regular-irregular": A2PastRegularIrregularLesson,
  "a2-past-continuous-when-while": A2PastContinuousWhenWhileLesson,
  "a2-future-forms": A2FutureFormsLesson,
  "a2-adverbs-adjective-order": A2AdverbsAdjectiveOrderLesson,
  "a2-spoken-reductions": A2SpokenReductionsLesson,
  "a2-indefinite-reflexive-pronouns": A2IndefiniteReflexivePronounsLesson,
  "a2-phrasal-verbs-logic": A2PhrasalVerbsLogicLesson,
  "a2-comparatives-superlatives": A2ComparativesSuperlativesLesson,
  "a2-daily-survival-travel": A2DailySurvivalTravelLesson,
  "a2-modals-obligation-advice": A2ModalsObligationAdviceLesson,
  "b1-present-perfect": B1PresentPerfectLesson,
  "b1-perfect-continuous": B1PerfectContinuousLesson,
  "b1-relative-clauses": B1RelativeClausesLesson,
  "b1-prepositions-advanced": B1PrepositionsAdvancedLesson,
  "b1-modals-habits": B1ModalsHabitsLesson,
  "b1-question-tags-short-answers": B1QuestionTagsShortAnswersLesson,
  "b1-conditionals-0-1-2": B1Conditionals012Lesson,
  "b1-confusing-verbs-make-do": B1ConfusingVerbsMakeDoLesson,
  "b1-phrasal-separable": B1PhrasalSeparableLesson,
  "b1-work-meetings-emails": B1WorkMeetingsEmailsLesson,
  "b1-connectors-storytelling": B1ConnectorsStorytellingLesson,
  "b2-colloquial-everyday": B2ColloquialEverydayLesson,
  "b2-gerunds-infinitives": B2GerundsInfinitivesLesson,
  "b2-future-perfect-continuous": B2FuturePerfectContinuousLesson,
  "b2-passive-causative": B2PassiveCausativeLesson,
  "b2-conditionals-3-mixed": B2Conditionals3MixedLesson,
  "b2-participle-clauses": B2ParticipleClausesLesson,
  "b2-reported-speech-connectors": B2ReportedSpeechConnectorsLesson,
  "b2-false-friends-collocations": B2FalseFriendsCollocationsLesson,
  "b2-polite-softening-requests": B2PoliteSofteningRequestsLesson,
  "b2-phrasal-verbs-work-tech": B2PhrasalVerbsWorkTechLesson,
  "c1-connected-speech": C1ConnectedSpeechLesson,
  "c1-discourse-markers-cohesion": C1DiscourseMarkersCohesionLesson,
  "c1-inversion-cleft-modals": C1InversionCleftModalsLesson,
  "c1-persuasion-debate-idioms": C1PersuasionDebateIdiomsLesson,
  "c1-advanced-register-diplomacy": C1AdvancedRegisterDiplomacyLesson,
  "c2-nuance-pragmatics": C2NuancePragmaticsLesson,
  "c2-irony-understatement-culture": C2IronyUnderstatementCultureLesson,
  "c2-rhetoric-idiomatic-mastery": C2RhetoricIdiomaticMasteryLesson,
  "a1-numbers-dates-prices": A1NumbersDatesPricesLesson,
  "a1-family-describing-people": A1FamilyDescribingPeopleLesson,
  "a1-directions-imperatives": A1DirectionsImperativesLesson,
  "a2-restaurant-shopping": A2RestaurantShoppingLesson,
  "a2-health-doctor": A2HealthDoctorLesson,
  "a2-too-enough-so-such": A2TooEnoughSoSuchLesson,
  "b1-opinions-agreeing": B1OpinionsAgreeingLesson,
  "b1-job-interview": B1JobInterviewLesson,
  "b2-wish-if-only": B2WishIfOnlyLesson,
  "b2-small-talk": B2SmallTalkLesson,
  "c1-ellipsis-short-answers": C1EllipsisShortAnswersLesson,
  "c2-stress-changes-meaning": C2StressChangesMeaningLesson
}
