from validation import JobMetric, SchemaError, ValidationError, parse_job_record


def test_parse_job_record_valid():
    res = parse_job_record({"job_id": " etl-42 ", "duration_ms": 120, "status": "succeeded"})
    assert res.is_ok
    assert res.value == JobMetric(job_id="etl-42", duration_ms=120, status="succeeded")


def test_parse_job_record_invalid_schema():
    res = parse_job_record({"job_id": "", "duration_ms": 10, "status": "pending"})
    assert not res.is_ok
    assert isinstance(res.error, SchemaError)


def test_parse_job_record_rejects_bool_and_bad_status():
    bool_res = parse_job_record({"job_id": "j1", "duration_ms": True, "status": "pending"})
    assert not bool_res.is_ok
    assert isinstance(bool_res.error, ValidationError)

    status_res = parse_job_record({"job_id": "j1", "duration_ms": 5, "status": "unknown"})
    assert not status_res.is_ok
    assert isinstance(status_res.error, ValidationError)
