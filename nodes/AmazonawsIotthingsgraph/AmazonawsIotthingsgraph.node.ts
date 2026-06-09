import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AmazonawsIotthingsgraph implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Iotthingsgraph',
		name: 'N8nDevAmazonawsIotthingsgraph',
		icon: { light: 'file:./amazonaws-iotthingsgraph.png', dark: 'file:./amazonaws-iotthingsgraph.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'AWS IoT Things Graph connects devices and services across different standards.',
		defaults: { name: 'Amazonaws Iotthingsgraph' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsIotthingsgraphApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
		],
	};
}
