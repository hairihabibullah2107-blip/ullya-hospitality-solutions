# Automated checks

The Pages workflow runs PHP syntax checks for the CMS API, JavaScript syntax checks for public assets and admin inline scripts, and an HTML audit for duplicate IDs and broken local href/src references. These checks are useful regression gates; they do not replace an end-to-end PHP + MySQL test on the target hosting environment.
