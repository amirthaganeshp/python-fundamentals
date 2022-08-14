import pytest
from models import CourseGrade, Transcript, WeightedGpaEvaluator


def test_course_grade_validation():
    with pytest.raises(ValueError):
        CourseGrade(code="", credits=3, grade_points=4.0)
    with pytest.raises(ValueError):
        CourseGrade(code="CSE6242", credits=0, grade_points=4.0)
    with pytest.raises(ValueError):
        CourseGrade(code="CSE6242", credits=3, grade_points=4.5)


def test_course_grade_is_frozen():
    course = CourseGrade(code="CSE6242", credits=3, grade_points=4.0)
    with pytest.raises(AttributeError):
        course.credits = 4  # type: ignore[misc]


def test_transcript_weighted_gpa():
    transcript = Transcript(student_id="gt-001", evaluator=WeightedGpaEvaluator())
    assert transcript.gpa() == 0.0
    transcript.add_course(CourseGrade("CSE6242", credits=3, grade_points=4.0))
    transcript.add_course(CourseGrade("ISYE6501", credits=3, grade_points=3.0))
    transcript.add_course(CourseGrade("ISYE6748", credits=6, grade_points=4.0))
    assert transcript.total_credits() == 12
    assert transcript.gpa() == pytest.approx(3.75)
