import HomeStats from "../views/dashboard/HomeStats";
import { Row, Col } from "reactstrap";
import RevenueReport from "@src/views/ui-elements/cards/analytics/RevenueReport";
import CardMeetup from "../views/ui-elements/cards/analytics/CardMeetup";
import  { useState, useEffect } from "react";
import { getDashboardReportApi } from "../services/report.service/reportservice";
import CardTransactions from "../views/ui-elements/cards/analytics/CardTransactions";
import GoalOverview from "../views/ui-elements/cards/analytics/GoalOverview"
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
         <Col lg="6" md="12">
          <CardTransactions />
        </Col>

           <Col lg="6" md="12">
          <GoalOverview />
        </Col>
      </Row>
    </div>
  );
};

export default Home;
