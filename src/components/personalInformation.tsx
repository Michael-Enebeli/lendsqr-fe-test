import "../styles/personalInformation.scss";

interface Props {
  details: any;
}

const PersonalInformation = ({ details }: Props) => {
  if (!details) return null;

  return (
    <div className="info-section">
      <h2>Personal Information</h2>

      <div className="info-grid">
        <div className="info-item">
          <p className="label">FULL NAME</p>
          <p className="value">{details.fullName}</p>
        </div>

        <div className="info-item">
          <p className="label">PHONE NUMBER</p>
          <p className="value">{details.phoneNumber}</p>
        </div>

        <div className="info-item">
          <p className="label">EMAIL ADDRESS</p>
          <p className="value">{details.email}</p>
        </div>

        <div className="info-item">
          <p className="label">BVN</p>
          <p className="value">{details.bvn}</p>
        </div>

        <div className="info-item">
          <p className="label">GENDER</p>
          <p className="value">{details.gender}</p>
        </div>

        <div className="info-item">
          <p className="label">MARITAL STATUS</p>
          <p className="value">{details.maritalStatus}</p>
        </div>

        <div className="info-item">
          <p className="label">CHILDREN</p>
          <p className="value">{details.children}</p>
        </div>

        <div className="info-item">
          <p className="label">TYPE OF RESIDENCE</p>
          <p className="value">{details.typeOfResidence}</p>
        </div>
      </div>


      <div className="info-section">
        <h2>Education and Employment</h2>

        <div className="info-grid two">
          <div className="info-item">
            <p className="label"> LEVEL OF EDUCATION</p>
            <p className="value">{details.educationLevel}</p>
          </div>

          <div className="info-item">
            <p className="label">EMPLOYMENT STATUS</p>
            <p className="value">{details.employmentStatus}</p>
          </div>

          <div className="info-item">
            <p className="label">SECTOR OF EMPLOYMENT</p>
            <p className="value">{details.sectorOfEmployment}</p>
          </div>

          <div className="info-item">
            <p className="label">duration of employment</p>
            <p className="value">{details.durationOfEmployment}</p>
          </div>

          <div className="info-item">
            <p className="label">office email</p>
            <p className="value">{details.officeEmail}</p>
          </div>

          <div className="info-item">
            <p className="label">MAonthly income</p>
            <p className="value">{details.monthlyIncome}</p>
          </div>

          <div className="info-item">
            <p className="label">loan repayment</p>
            <p className="value">{details.loanRepayment}</p>
          </div>
        </div>
      </div>


      <div className="info-section">
        <h2>Socials</h2>

        <div className="info-grid">
          <div className="info-item">
            <p className="label"> twiiter</p>
            <p className="value">{details.socials.twitter}</p>
          </div>

          <div className="info-item">
            <p className="label">facebook</p>
            <p className="value">{details.socials.facebook}</p>
          </div>

          <div className="info-item">
            <p className="label">instagram</p>
            <p className="value">{details.socials.instagram}</p>
          </div>
        </div>
      </div>



      <div className="info-section">
        <h2>Gurantor</h2>

        <div className="info-grid">
          <div className="info-item">
            <p className="label"> fullname</p>
            <p className="value">{details.guarantor.fullName}</p>
          </div>

          <div className="info-item">
            <p className="label">phone number</p>
            <p className="value">{details.guarantor.phoneNumber}</p>
          </div>

          <div className="info-item">
            <p className="label">email address</p>
            <p className="value">{details.guarantor.email}</p>
          </div>

           <div className="info-item">
            <p className="label">relationship</p>
            <p className="value">{details.guarantor.relationship}</p>
          </div>
        </div>

          <div className="info-grid">
         <div className="info-item">
            <p className="label"> fullname</p>
            <p className="value">{details.guarantor.fullName}</p>
          </div>

          <div className="info-item">
            <p className="label">phone number</p>
            <p className="value">{details.guarantor.phoneNumber}</p>
          </div>

          <div className="info-item">
            <p className="label">email address</p>
            <p className="value">{details.guarantor.email}</p>
          </div>

           <div className="info-item">
            <p className="label">relationship</p>
            <p className="value">{details.guarantor.relationship}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInformation;
