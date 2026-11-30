import HomeStats from "../views/dashboard/HomeStats";
import { Row, Col } from "reactstrap";
import RevenueReport from "@src/views/ui-elements/cards/analytics/RevenueReport";
import CardUserTimeline from "@src/views/ui-elements/cards/advance/CardUserTimeline";
import CardMeetup from "../views/ui-elements/cards/analytics/CardMeetup";
import React, { useState, useEffect } from "react";
import { getDashboardReportApi } from "../services/report.service/reportservice";

const Home = () => {
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await getDashboardReportApi();
        setReportData(res);
      } catch (err) {
      }
    };
    fetchReport();
  }, []);
  return (
    <div id="dashboard-analytics">
      <div className="mb-2">
        <HomeStats reportData={reportData} />
      </div>

      <Row className="match-height">
        <Col lg="8" md="12">
          <RevenueReport />
        </Col>

        <Col lg="4" md="12">
          <CardMeetup />
        </Col>
      </Row>
    </div>
  );
};

export default Home;
