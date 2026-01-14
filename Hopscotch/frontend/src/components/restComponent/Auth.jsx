import { useState } from 'react'
import { CircleQuestionMark, Trash, ExternalLink, ChevronUp } from 'lucide-react'

const Auth = ({ authType, setAuthType, authData, setAuthData }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [msg, setMsg] = useState("")  // message to display

    const authOptions = [
        "Inherit", "None", "Basic Auth", "Digest Auth", "Bearer",
        "OAuth 2.0", "API Key", "AWS Signature", "HAWK", "JWT"
    ]

    const handleSelect = (type) => {
        setAuthType(type)
        setDropdownOpen(false)
        setMsg("")  // reset message
    }

    const updateField = (field, value) => {
        setMsg("")  // clear message when user types
        setAuthData({ ...authData, [field]: value })
    }

    const generateToken = async () => {
        const { tokenUrl, client_id, client_secret, scope } = authData;

        if (!tokenUrl || !client_id || !client_secret || !scope) {
            setMsg("All fields are required");
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/generate-token", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tokenUrl,
                    client_id,
                    client_secret,
                    scope
                })
            });

            const data = await res.json();
            if (data.access_token) {
                setAuthData({ ...authData, token: data.access_token });
                setMsg("Token: " + data.access_token);
            } else {
                setMsg("Error: " + (data.error_description || JSON.stringify(data)));
            }
        } catch (err) {
            setMsg("Token request error: " + err.message);
        }
    };


    return (
        <div className='flex flex-col h-full'>
            <div className='flex items-center justify-between px-3 py-2 border-b-1 border-gray-700 relative'>
                <div className='flex items-center gap-2 text-xs cursor-pointer'
                    onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <h2>Authorization Type: <span className='font-bold'>{authType}</span></h2>
                    <ChevronUp size={16} className={`transition-transform ${dropdownOpen ? '' : 'rotate-180'}`} />
                </div>
                <div className='flex items-center gap-3 text-xs'>
                    <label className='flex items-center gap-1 cursor-pointer'>
                        <input type="checkbox" className='accent-[#6366f1] w-4 h-4' /> Enabled
                    </label>
                    <CircleQuestionMark size={16} />
                    <Trash size={16} />
                </div>

                {dropdownOpen &&
                    <div className='absolute z-50 bg-black border border-gray-700 rounded shadow-md top-9 left-0 text-xs w-44'>
                        {authOptions.map(option => (
                            <div key={option} className='px-4 py-2 hover:bg-gray-700 cursor-pointer'
                                onClick={() => handleSelect(option)}>
                                {option}
                            </div>
                        ))}
                    </div>
                }
            </div>

            {/* KEEP ALL OTHER LOGIC SAME */}

            <div className='flex text-xs flex-1'>
                {['Inherit', 'None', 'Digest Auth', 'Bearer', 'API Key', 'AWS Signature', 'HAWK', 'JWT'].includes(authType) &&
                    <h3 className='flex-2 border-r border-gray-700 p-3'>
                        Please save this request in any collection to inherit authorization
                    </h3>
                }

                {authType === 'Basic Auth' &&
                    <div className='flex-2 border-r border-gray-700 text-sm'>
                        <div className='border w-full flex items-center border-b border-gray-700'>
                            <label className='px-5 py-1'>Username</label>
                            <input type="text" className='flex-1 outline-none bg-transparent text-white'
                                placeholder='john_doe'
                                value={authData.username || ''}
                                onChange={(e) => updateField('username', e.target.value)}
                            />
                        </div>
                        <div className='border w-full flex items-center border-b border-gray-700'>
                            <label className='px-5 py-1'>Password</label>
                            <input type="password" className='flex-1 outline-none bg-transparent text-white'
                                placeholder='Enter password'
                                value={authData.password || ''}
                                onChange={(e) => updateField('password', e.target.value)}
                            />
                        </div>
                    </div>
                }

                {authType === 'OAuth 2.0' &&
                    <div className='flex-2 border-r border-gray-700 text-sm flex flex-col gap-2 p-2'>
                        <div className='flex items-center gap-2'>
                            <label className='w-32'>Token URL</label>
                            <input
                                className='flex-1 outline-none bg-transparent text-white'
                                placeholder='https://your-org.okta.com/oauth2/default/v1/token'
                                value={authData.tokenUrl || ''}
                                onChange={(e) => updateField('tokenUrl', e.target.value)}
                            />
                        </div>
                        <div className='flex items-center gap-2'>
                            <label className='w-32'>Client ID</label>
                            <input
                                className='flex-1 outline-none bg-transparent text-white'
                                placeholder='client_id'
                                value={authData.client_id || ''}
                                onChange={(e) => updateField('client_id', e.target.value)}
                            />
                        </div>
                        <div className='flex items-center gap-2'>
                            <label className='w-32'>Client Secret</label>
                            <input
                                className='flex-1 outline-none bg-transparent text-white'
                                placeholder='client_secret'
                                value={authData.client_secret || ''}
                                onChange={(e) => updateField('client_secret', e.target.value)}
                            />
                        </div>
                        <div className='flex items-center gap-2'>
                            <label className='w-32'>Scope</label>
                            <input
                                className='flex-1 outline-none bg-transparent text-white'
                                placeholder='read write'
                                value={authData.scope || ''}
                                onChange={(e) => updateField('scope', e.target.value)}
                            />
                        </div>

                        <button className='mt-2 px-3 py-1 border border-gray-700 bg-gray-800 rounded'
                            onClick={generateToken}>
                            Generate Token
                        </button>

                        {msg && <div className='text-yellow-300 text-xs mt-1 break-all'>{msg}</div>}
                    </div>
                }


                <div className='flex flex-col flex-1 p-3 gap-2 text-xs'>
                    <h3>The authorization header will be automatically generated when you send the request.</h3>
                    <div className='flex items-center gap-2 text-[#6366f1] font-semibold'>
                        <h3>Learn how</h3>
                        <ExternalLink size={16} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Auth
