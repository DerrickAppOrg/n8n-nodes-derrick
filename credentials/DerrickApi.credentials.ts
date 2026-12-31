import {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class DerrickApi implements ICredentialType {
	name = 'derrickApi';

	displayName = 'Derrick API';

	icon: Icon = { light: 'file:../icons/derrick.svg', dark: 'file:../icons/derrick.dark.svg' };

	documentationUrl = 'https://derrick-app.com/mcp';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your Derrick API key. Sign in to the Derrick web app and open API & MCP. API access is included in every plan, the free plan included.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://app1.derrick-app.com/api/v1',
			url: '/account',
			method: 'GET',
		},
	};
}
