var config = {
	address: "0.0.0.0",
	port: 443,
	ipWhitelist: [],
	useHttps: true,
	httpsCertificate: "/tls/tls.crt",
	httpsPrivateKey: "/tls/tls.key",

	language: "en",
	timeFormat: 24,
	units: "metric",
	timezone: "Europe/Berlin",

	modules: [
		/*{
			module: "MMM-chromecast",
			position: "top_right",
		},*/
		{
			module: "alert",
		},
		{
			module: "clock",
			position: "top_left",
			config: {
				showWeek: true,
				clockBold: true,
			},
		},
		{
			module: "weather",
			position: "top_left",
			config: {
				weatherProvider: "openweathermap",
				apiKey: "${OWM_APIKEY}",
				type: "current",
				lat: 51.047719400780146,
				lon: 13.734994989024981,
				updateInterval: 30 * 60 * 1000,
			},
		},
		{
			module: "MMM-CalendarExt2",
			config: {
				rotateInterval: 60 * 1000,
				deduplicateEventsOn: [
					"startDate",
					"endDate",
					"title",
				],
				scenes: [
					{
						name: "DEFAULT",
						views: ["current", "upcoming"],
					},
				],
				views: [
					{
						name: "current",
						mode: "current",
						position: "top_right",
						maxDays: 1,
						locale: "en",
						hideOverflow: false,
						filterPassedEvent: true,
					},
					{
						name: "upcoming",
						mode: "upcoming",
						position: "top_right",
						maxDays: 3,
						locale: "en",
						hideOverflow: false,
						filterPassedEvent: true,
						useEventTimeRelative: false,
					},
				],
				calendars: [
					{
						name: "Anja",
						url: "http://calserv/AnjaPrivate.ics",
					},
					{
						name: "Andre",
						url: "http://calserv/AndrePrivate.ics",
					},
					{
						name: "Family",
						url: "http://calserv/Family.ics",
					},
					{
						name: "Tobi",
						url: "http://calserv/TobiPrivate.ics",
						filter: (event) => {
							if (
								event.title ==
								"Schule"
							) {
								return false;
							}
							return true;
						},
					},
					{
						name: "Tobi Shared",
						url: "http://calserv/TobiShared.ics",
					},
					{
						name: "Tanzkalender",
						url: "http://calserv/Tanzkalender.ics",
					},
				],
			},
		},
		{
			module: "MMM-BackendHeartbeat",
			position: "bottom_right",
			config: {
				heartbeatInterval: 1000,
				heartbeatTimeout: 15000
			}
		},
		{
			module: "MMM-Cursor",
			config: {
				timeout: 2500,
			},
		},
	],
};

/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") {
	module.exports = config;
}
